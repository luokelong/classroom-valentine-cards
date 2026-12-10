import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  PUN_PRESETS,
  THEME_OPTIONS,
  ValentineSheetCanvas,
} from './components/ValentineSheetCanvas';
import type {
  CardLayout,
  HostContext,
  HostTier,
  PaperSize,
  PunPresetId,
  ThemeId,
  ToastNotice,
  ValentineCardSlot,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  PAPER_CONFIGS,
  exportSvgStream,
  formatBytes,
  isStandaloneWindow,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const MAX_CLASSMATES = 24;
const SAMPLE_CLASSMATES = ['Liam', 'Olivia', 'Noah', 'Ava', 'Mason', 'Sophia'].join('\n');

interface ValentineFormState extends Record<string, unknown> {
  childName: string;
  classmateList: string;
  punPreset: PunPresetId;
  customPun: string;
  layout: CardLayout;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const FORM_STORAGE_KEY = buildStorageKey('classroom-valentine-cards', 1);

const DEFAULT_FORM_STATE: ValentineFormState = {
  childName: 'Emma',
  classmateList: SAMPLE_CLASSMATES,
  punPreset: 'dino-mite',
  customPun: '',
  layout: '6-up',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_PUN_IDS = new Set<PunPresetId>(PUN_PRESETS.map((option) => option.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: ValentineFormState
): ValentineFormState {
  const childName =
    typeof raw.childName === 'string' ? raw.childName.slice(0, 36) : defaults.childName;
  const classmateList =
    typeof raw.classmateList === 'string'
      ? raw.classmateList.slice(0, 1200)
      : defaults.classmateList;
  const punPreset: PunPresetId =
    typeof raw.punPreset === 'string' && VALID_PUN_IDS.has(raw.punPreset as PunPresetId)
      ? (raw.punPreset as PunPresetId)
      : defaults.punPreset;
  const customPun =
    typeof raw.customPun === 'string' ? raw.customPun.slice(0, 48) : defaults.customPun;
  const layout: CardLayout =
    raw.layout === '4-up' || raw.layout === '6-up' ? raw.layout : defaults.layout;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    childName,
    classmateList,
    punPreset,
    customPun,
    layout,
    paperSize,
    themeId,
  };
}

function parseClassmateRoster(rawText: string): {
  names: string[];
  totalEntered: number;
  overflowCount: number;
} {
  const allNames = rawText
    .split(/[\r\n,]+/)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0)
    .map((entry) => entry.slice(0, 32));

  const names = allNames.slice(0, MAX_CLASSMATES);
  return {
    names,
    totalEntered: allNames.length,
    overflowCount: Math.max(0, allNames.length - MAX_CLASSMATES),
  };
}

function chunkCardsIntoPages(
  names: string[],
  layout: CardLayout
): { pages: ValentineCardSlot[][]; spareCount: number } {
  const cardsPerPage = layout === '4-up' ? 4 : 6;

  if (names.length === 0) {
    return {
      pages: [Array.from({ length: cardsPerPage }, () => ({ recipient: null }))],
      spareCount: cardsPerPage,
    };
  }

  const pages: ValentineCardSlot[][] = [];
  for (let i = 0; i < names.length; i += cardsPerPage) {
    const slice = names.slice(i, i + cardsPerPage);
    const pageSlots: ValentineCardSlot[] = slice.map((name) => ({ recipient: name }));
    while (pageSlots.length < cardsPerPage) {
      pageSlots.push({ recipient: null });
    }
    pages.push(pageSlots);
  }

  const totalSlots = pages.length * cardsPerPage;
  return {
    pages,
    spareCount: totalSlots - names.length,
  };
}

function toSafeFilename(childName: string): string {
  const slug = childName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  return slug ? `${slug}-valentine-cards.pdf` : 'classroom-valentine-cards.pdf';
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    childName,
    classmateList,
    punPreset,
    customPun,
    layout,
    paperSize,
    themeId,
  } = formState;

  const updateFormField = useCallback(
    <K extends keyof ValentineFormState>(field: K, value: ValentineFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const roster = useMemo(() => parseClassmateRoster(classmateList), [classmateList]);
  const { pages, spareCount } = useMemo(
    () => chunkCardsIntoPages(roster.names, layout),
    [roster.names, layout]
  );
  const pageCount = pages.length;

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly whenever classmate count or layout changes pageCount
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    const activeRefs = svgRefs.current.slice(0, pageCount);
    const result = exportSvgStream(activeRefs, {
      pageSize: paper.id,
      widthPt: paper.widthPt,
      heightPt: paper.heightPt,
      filename: toSafeFilename(childName),
      isProTheme: activeTheme.isPro,
    });

    if (result.pageCount === 0) {
      showToast({
        tone: 'error',
        title: 'No printable vector sheets found',
        detail: 'Unable to serialize SVG stream from the preview stage.',
      });
      return;
    }

    const sizeLabel = formatBytes(result.totalBytes);
    const proFlag = activeTheme.isPro ? 'Pro theme' : 'Free theme';
    const pageWord = result.pageCount === 1 ? 'page' : 'pages';

    if (result.mode === 'standalone') {
      showToast({
        tone: 'success',
        title: 'Vector SVG stream generated',
        detail: `${result.pageCount} ${pageWord} · ${layout} · ${paper.shortLabel} · ${proFlag} · ${sizeLabel}`,
      });
    } else if (result.mode === 'iframe') {
      showToast({
        tone: 'info',
        title: 'Sent to PrintReady host',
        detail: `${result.pageCount} ${pageWord} · ${layout} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else if (result.mode === 'android') {
      showToast({
        tone: 'info',
        title: 'Sent to Android print bridge',
        detail: `${result.pageCount} ${pageWord} · ${layout} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else {
      showToast({
        tone: 'info',
        title: 'Sent to iOS print bridge',
        detail: `${result.pageCount} ${pageWord} · ${layout} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    }
  };

  const totalCardSlots = pageCount * (layout === '4-up' ? 4 : 6);
  const rosterSummaryText =
    roster.names.length === 0
      ? `${pageCount} page · ${totalCardSlots} blank cards`
      : spareCount > 0
        ? `${pageCount} ${pageCount === 1 ? 'page' : 'pages'} · ${roster.names.length} named · ${spareCount} blank ${spareCount === 1 ? 'spare' : 'spares'}`
        : `${pageCount} ${pageCount === 1 ? 'page' : 'pages'} · ${roster.names.length} named cards`;

  const controls = (
    <>
      {/* Card Details Section */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <h2 id="section-details" className="text-xs font-semibold text-slate-900">
          Card Details
        </h2>

        <div className="space-y-1.5">
          <label htmlFor="child-name" className="block text-xs font-medium text-slate-600">
            Child&apos;s Name
          </label>
          <input
            id="child-name"
            type="text"
            value={childName}
            maxLength={36}
            onChange={(e) => updateFormField('childName', e.target.value)}
            placeholder="e.g. Emma (leave blank to write by hand)"
            className="w-full h-10 px-3 text-base lg:text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:border-slate-900 focus:outline-none transition-colors"
          />
          <p className="text-[11px] text-slate-500 break-words">
            Prints as &ldquo;From: {childName.trim() || '________'}&rdquo; on every card
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="classmate-list"
              className="block text-xs font-medium text-slate-600"
            >
              Classmate List
            </label>
            <div className="flex items-center gap-2 text-[11px] font-tabular">
              <span className="text-slate-500">
                {roster.names.length}/{MAX_CLASSMATES}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              {classmateList.trim().length > 0 ? (
                <button
                  type="button"
                  onClick={() => updateFormField('classmateList', '')}
                  className="text-slate-600 hover:text-slate-900 underline underline-offset-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                >
                  Clear
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => updateFormField('classmateList', SAMPLE_CLASSMATES)}
                  className="text-slate-600 hover:text-slate-900 underline underline-offset-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                >
                  Load sample
                </button>
              )}
            </div>
          </div>

          <textarea
            id="classmate-list"
            rows={5}
            value={classmateList}
            maxLength={1200}
            onChange={(e) => updateFormField('classmateList', e.target.value)}
            placeholder="Paste up to 24 names (one per line or separated by commas), or leave blank for handwritten cards"
            className="w-full px-3 py-2.5 text-base lg:text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:border-slate-900 focus:outline-none transition-colors resize-y leading-relaxed"
          />

          <p className="text-[11px] text-slate-500 font-tabular">
            {rosterSummaryText}
          </p>

          {roster.overflowCount > 0 ? (
            <p role="status" className="text-[11px] text-amber-700 font-tabular">
              Showing first {MAX_CLASSMATES} of {roster.totalEntered} pasted names ({roster.overflowCount} extra omitted).
            </p>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* Fun Pun Preset Section */}
      <section aria-labelledby="section-pun" className="space-y-2.5">
        <h2 id="section-pun" className="text-xs font-semibold text-slate-900">
          Fun Pun Preset
        </h2>

        <div role="radiogroup" aria-label="Fun pun preset" className="space-y-1.5">
          {PUN_PRESETS.map((option) => {
            const isSelected = punPreset === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('punPreset', option.id)}
                className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <span className="truncate">{option.label}</span>
                <span
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center ${
                    isSelected ? 'border-slate-900' : 'border-slate-300'
                  }`}
                >
                  {isSelected ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900 block" />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        {punPreset === 'custom' ? (
          <div className="pt-1 space-y-1.5">
            <label htmlFor="custom-pun" className="block text-xs font-medium text-slate-600">
              Custom Headline
            </label>
            <input
              id="custom-pun"
              type="text"
              value={customPun}
              maxLength={48}
              onChange={(e) => updateFormField('customPun', e.target.value)}
              placeholder="Happy Valentine's Day!"
              className="w-full h-10 px-3 text-base lg:text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:border-slate-900 focus:outline-none transition-colors"
            />
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* Page Setup Section */}
      <section aria-labelledby="section-layout" className="space-y-4">
        <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
          Page Setup
        </h2>

        {/* Card Layout Toggle */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-600">Cards per Sheet</span>
          <div
            role="group"
            aria-label="Cards per sheet layout"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {(['4-up', '6-up'] as CardLayout[]).map((layoutKey) => {
              const isSelected = layout === layoutKey;
              return (
                <button
                  key={layoutKey}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('layout', layoutKey)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {layoutKey === '4-up' ? '4-up (2×2)' : '6-up (2×3)'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Paper Size Toggle */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-600">Paper Size</span>
          <div
            role="group"
            aria-label="Paper size"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
              const cfg = PAPER_CONFIGS[sizeKey];
              const isSelected = paperSize === sizeKey;
              return (
                <button
                  key={sizeKey}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('paperSize', sizeKey)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cfg.shortLabel}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 font-tabular">
            {paper.label} · {paper.marginPt} pt safe margin
          </p>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* Theme Switcher Section */}
      <section aria-labelledby="section-theme" className="space-y-2.5">
        <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
          Print Theme
        </h2>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 truncate">
                    {option.description}
                  </p>
                </div>

                {/* Flat Vector Swatch Strip */}
                <div className="flex items-center shrink-0 border border-slate-200 rounded overflow-hidden">
                  {option.swatchClasses.map((bgClass, idx) => (
                    <span
                      key={idx}
                      className={`w-3.5 h-5 block ${bgClass}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 active:bg-slate-950 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span>Download Vector PDF</span>
    </button>
  );

  const devFooter = showDevTierToggle ? (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] text-slate-500 whitespace-nowrap">
        Standalone Tier
      </span>
      <div
        role="group"
        aria-label="Simulate host tier"
        className="inline-flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-md"
      >
        {(['free', 'pro'] as const).map((tierValue) => {
          const active = effectiveTier === tierValue;
          return (
            <button
              key={tierValue}
              type="button"
              aria-pressed={active}
              onClick={() => setDevTierOverride(tierValue)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium capitalize transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-slate-900 ${
                active
                  ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tierValue}
            </button>
          );
        })}
      </div>
    </div>
  ) : undefined;

  return (
    <WorkspaceLayout
      toolTitle="Classroom Valentine Cards"
      toolSubtitle="Multi-up vector sheets with dashed trim lines"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      primaryAction={primaryAction}
      devFooter={devFooter}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <ValentineSheetCanvas
          childName={childName}
          punPreset={punPreset}
          customPun={customPun}
          layout={layout}
          pages={pages}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
