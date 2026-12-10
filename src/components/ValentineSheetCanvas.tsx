import React from 'react';
import type {
  CardLayout,
  HostTier,
  PaperConfig,
  PunPresetId,
  PunPresetOption,
  ThemeId,
  ThemeOption,
  ValentineCardSlot,
} from '../types/print';
import {
  ValentineArtwork,
  buildHeartPath,
  buildSparkle4Path,
  buildStar5Points,
  type ArtworkPalette,
} from './ValentineArtwork';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'B&W coloring-in cards with crisp outlines',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#94A3B8]'],
  },
  {
    id: 'sweet-hearts',
    name: 'Sweet Hearts',
    description: 'Soft blush & coral-red flat vector hearts',
    isPro: true,
    swatchClasses: ['bg-[#FFF5F7]', 'bg-[#F7A8BA]', 'bg-[#D9385A]'],
  },
  {
    id: 'dino-valentine',
    name: 'Dino Valentine',
    description: 'Kid-friendly mint, dino teal & sunny stars',
    isPro: true,
    swatchClasses: ['bg-[#F3FAF6]', 'bg-[#2E8B6E]', 'bg-[#E8A328]'],
  },
  {
    id: 'cosmic-space',
    name: 'Cosmic Space',
    description: 'Soft periwinkle sky, indigo, planets & stars',
    isPro: true,
    swatchClasses: ['bg-[#F2F5FE]', 'bg-[#4C6EF5]', 'bg-[#F2AE2E]'],
  },
];

export const PUN_PRESETS: PunPresetOption[] = [
  {
    id: 'dino-mite',
    label: "You're Dino-Mite!",
    headline: "You're Dino-Mite!",
  },
  {
    id: 'out-of-world',
    label: "You're Out of This World!",
    headline: "You're Out of This World!",
  },
  {
    id: 'wheelie-friends',
    label: "Wheelie Glad We're Friends!",
    headline: "Wheelie Glad We're Friends!",
  },
  {
    id: 'custom',
    label: 'Custom Message',
    headline: '',
  },
];

interface CardThemePalette {
  pageFill: string;
  trimStroke: string;
  cardFill: string;
  cardBorderStroke: string | null;
  cardBorderWidth: number;
  headlineFill: string;
  labelFill: string;
  nameFill: string;
  lineStroke: string;
  footerMutedFill: string;
  footerStrongFill: string;
  cornerAccentA: string;
  cornerAccentB: string;
  headlineFont: string;
  bodyFont: string;
  metaFont: string;
  artwork: ArtworkPalette;
}

const THEME_PALETTES: Record<ThemeId, CardThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    trimStroke: '#8C8C8C',
    cardFill: '#FFFFFF',
    cardBorderStroke: '#1A1A1A',
    cardBorderWidth: 0.9,
    headlineFill: '#111111',
    labelFill: '#444444',
    nameFill: '#111111',
    lineStroke: '#555555',
    footerMutedFill: '#666666',
    footerStrongFill: '#111111',
    cornerAccentA: '#111111',
    cornerAccentB: '#111111',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    artwork: {
      isColoring: true,
      stroke: '#111111',
      primaryFill: '#FFFFFF',
      secondaryFill: '#FFFFFF',
      accentFill: '#FFFFFF',
      heartFill: '#FFFFFF',
      starFill: '#FFFFFF',
      detailFill: '#FFFFFF',
      surfaceFill: '#FFFFFF',
    },
  },
  'sweet-hearts': {
    pageFill: '#FFFFFF',
    trimStroke: '#C89EA8',
    cardFill: '#FFF5F7',
    cardBorderStroke: '#F2B5C4',
    cardBorderWidth: 1,
    headlineFill: '#6B1832',
    labelFill: '#9B4D64',
    nameFill: '#4B1224',
    lineStroke: '#E39EB0',
    footerMutedFill: '#8E6170',
    footerStrongFill: '#6B1832',
    cornerAccentA: '#F59BB1',
    cornerAccentB: '#D9385A',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    artwork: {
      isColoring: false,
      stroke: '#6B1832',
      primaryFill: '#E95B7B',
      secondaryFill: '#F9B8C8',
      accentFill: '#F48CA5',
      heartFill: '#D9385A',
      starFill: '#F6B6C6',
      detailFill: '#6B1832',
      surfaceFill: '#FFF5F7',
    },
  },
  'dino-valentine': {
    pageFill: '#FFFFFF',
    trimStroke: '#9BB5AA',
    cardFill: '#F3FAF6',
    cardBorderStroke: '#BFE2D3',
    cardBorderWidth: 1,
    headlineFill: '#173E31',
    labelFill: '#466E5E',
    nameFill: '#133328',
    lineStroke: '#9CCBB8',
    footerMutedFill: '#56786B',
    footerStrongFill: '#173E31',
    cornerAccentA: '#E8A328',
    cornerAccentB: '#E05263',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    artwork: {
      isColoring: false,
      stroke: '#173E31',
      primaryFill: '#3B9E7E',
      secondaryFill: '#A7DEC8',
      accentFill: '#E8A328',
      heartFill: '#E05263',
      starFill: '#F0AE30',
      detailFill: '#1E4D3D',
      surfaceFill: '#F3FAF6',
    },
  },
  'cosmic-space': {
    pageFill: '#FFFFFF',
    trimStroke: '#9CAAD4',
    cardFill: '#F2F5FE',
    cardBorderStroke: '#C5D2F6',
    cardBorderWidth: 1,
    headlineFill: '#1D2B64',
    labelFill: '#4F609B',
    nameFill: '#16224F',
    lineStroke: '#AAB9E6',
    footerMutedFill: '#5B6C9E',
    footerStrongFill: '#1D2B64',
    cornerAccentA: '#F2AE2E',
    cornerAccentB: '#4C6EF5',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    artwork: {
      isColoring: false,
      stroke: '#1D2B64',
      primaryFill: '#4C6EF5',
      secondaryFill: '#BAC8FF',
      accentFill: '#E55373',
      heartFill: '#E55373',
      starFill: '#F2AE2E',
      detailFill: '#1D2B64',
      surfaceFill: '#F2F5FE',
    },
  },
};

function clampName(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function wrapHeadline(text: string, maxCharsPerLine: number): string[] {
  const cleaned = text.trim() || "Happy Valentine's Day!";
  if (cleaned.length <= maxCharsPerLine) {
    return [cleaned];
  }

  const words = cleaned.split(/\s+/);
  if (words.length === 1) {
    return [
      cleaned.slice(0, maxCharsPerLine),
      clampName(cleaned.slice(maxCharsPerLine), maxCharsPerLine),
    ];
  }

  let bestSplit = 1;
  let bestScore = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i += 1) {
    const first = words.slice(0, i).join(' ');
    const second = words.slice(i).join(' ');
    const overflow =
      Math.max(0, first.length - maxCharsPerLine) +
      Math.max(0, second.length - maxCharsPerLine);
    const balance = Math.abs(first.length - second.length);
    const score = overflow * 100 + balance;
    if (score < bestScore) {
      bestScore = score;
      bestSplit = i;
    }
  }

  const line1 = clampName(words.slice(0, bestSplit).join(' '), maxCharsPerLine + 2);
  const line2 = clampName(words.slice(bestSplit).join(' '), maxCharsPerLine + 2);
  return [line1, line2];
}

export interface ValentineSheetCanvasProps {
  childName: string;
  punPreset: PunPresetId;
  customPun: string;
  layout: CardLayout;
  pages: ValentineCardSlot[][];
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ValentineSheetCanvas({
  childName,
  punPreset,
  customPun,
  layout,
  pages,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ValentineSheetCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const cols = 2;
  const rows = layout === '4-up' ? 2 : 3;
  const footerReserve = 22;

  const gridX = marginPt;
  const gridY = marginPt;
  const gridW = widthPt - marginPt * 2;
  const gridH = heightPt - marginPt * 2 - footerReserve;

  const cardW = gridW / cols;
  const cardH = gridH / rows;
  const centerX = widthPt / 2;
  const footerY = heightPt - marginPt - 4;

  const presetObj = PUN_PRESETS.find((item) => item.id === punPreset);
  const resolvedHeadline =
    punPreset === 'custom'
      ? customPun.trim() || "Happy Valentine's Day!"
      : presetObj?.headline ?? "You're Dino-Mite!";

  const isFourUp = layout === '4-up';
  const headlineLines = wrapHeadline(resolvedHeadline, isFourUp ? 22 : 24);
  const displaySender = childName.trim() ? clampName(childName, 24) : '';
  const totalPages = pages.length;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <>
      {pages.map((slots, pageIndex) => {
        const pageNumber = pageIndex + 1;

        return (
          <div
            key={`${paper.id}-${layout}-page-${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_2px_12px_rgba(15,23,42,0.08),0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/5`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`Classroom Valentine Cards (${layout}) - Page ${pageNumber} of ${totalPages}`}
            >
              {/* Full-bleed flat sheet background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Multi-Up Valentine Cards */}
              {slots.map((slot, slotIdx) => {
                const col = slotIdx % cols;
                const row = Math.floor(slotIdx / cols);
                const cardX = gridX + col * cardW;
                const cardY = gridY + row * cardH;
                const cardCenterX = cardX + cardW / 2;

                const inset = isFourUp ? 9 : 7.5;
                const innerX = cardX + inset;
                const innerY = cardY + inset;
                const innerW = cardW - inset * 2;
                const innerH = cardH - inset * 2;

                // Scaled pure-vector centerpiece placement (120 x 84 source box)
                const artScale = isFourUp ? 1.38 : 1.02;
                const artW = 120 * artScale;
                const artH = 84 * artScale;
                const artX = cardCenterX - artW / 2;
                const artY = isFourUp
                  ? innerY + innerH * 0.12
                  : innerY + innerH * 0.08;

                // Headline typography metrics
                const headlineFontSize = isFourUp
                  ? headlineLines.length > 1
                    ? 16
                    : 18
                  : headlineLines.length > 1
                    ? 13
                    : 14.5;
                const headlineLineGap = isFourUp ? 20 : 15.5;
                const headlineBaseY =
                  artY + artH + (isFourUp ? 28 : 18);

                // To / From writing lines at the bottom of the card
                const fieldPadX = isFourUp ? 22 : 17;
                const fieldLeftX = innerX + fieldPadX;
                const fieldRightX = innerX + innerW - fieldPadX;
                const fieldFontSize = isFourUp ? 11.5 : 9.8;
                const nameFontSize = isFourUp ? 12.5 : 10.5;
                const fromY = innerY + innerH - (isFourUp ? 24 : 16);
                const toY = fromY - (isFourUp ? 28 : 22);

                const toLineStart = fieldLeftX + (isFourUp ? 23 : 19);
                const fromLineStart = fieldLeftX + (isFourUp ? 37 : 31);
                const displayRecipient = slot.recipient
                  ? clampName(slot.recipient, 24)
                  : '';

                return (
                  <g key={`card-${pageIndex}-${slotIdx}`}>
                    {/* Card tinted face / subtle safe frame */}
                    <rect
                      x={innerX}
                      y={innerY}
                      width={innerW}
                      height={innerH}
                      rx={8}
                      fill={palette.cardFill}
                      stroke={palette.cardBorderStroke ?? 'none'}
                      strokeWidth={palette.cardBorderStroke ? palette.cardBorderWidth : 0}
                    />

                    {/* Subtle theme corner accents */}
                    {themeId === 'sweet-hearts' ? (
                      <g>
                        <path
                          d={buildHeartPath(innerX + 16, innerY + 16, isFourUp ? 5.5 : 4.4)}
                          fill={palette.cornerAccentA}
                        />
                        <path
                          d={buildHeartPath(
                            innerX + innerW - 16,
                            innerY + 16,
                            isFourUp ? 5.5 : 4.4
                          )}
                          fill={palette.cornerAccentB}
                        />
                        <circle
                          cx={innerX + 27}
                          cy={innerY + 15}
                          r={1.6}
                          fill={palette.cornerAccentB}
                          opacity={0.55}
                        />
                        <circle
                          cx={innerX + innerW - 27}
                          cy={innerY + 15}
                          r={1.6}
                          fill={palette.cornerAccentA}
                        />
                      </g>
                    ) : themeId === 'dino-valentine' ? (
                      <g>
                        <polygon
                          points={buildStar5Points(
                            innerX + 16,
                            innerY + 16,
                            isFourUp ? 6 : 4.8,
                            isFourUp ? 2.7 : 2.1
                          )}
                          fill={palette.cornerAccentA}
                        />
                        <path
                          d={buildHeartPath(
                            innerX + innerW - 16,
                            innerY + 16,
                            isFourUp ? 5 : 4
                          )}
                          fill={palette.cornerAccentB}
                        />
                        <circle
                          cx={innerX + 27}
                          cy={innerY + 16}
                          r={1.6}
                          fill="#3B9E7E"
                          opacity={0.45}
                        />
                        <circle
                          cx={innerX + innerW - 27}
                          cy={innerY + 16}
                          r={1.6}
                          fill={palette.cornerAccentA}
                        />
                      </g>
                    ) : themeId === 'cosmic-space' ? (
                      <g>
                        {/* Mini ringed planet top-left */}
                        <g
                          transform={`translate(${(innerX + 18).toFixed(2)}, ${(innerY + 16).toFixed(2)}) rotate(-18)`}
                        >
                          <ellipse
                            cx={0}
                            cy={0}
                            rx={isFourUp ? 8.2 : 6.6}
                            ry={isFourUp ? 2.5 : 2}
                            fill="none"
                            stroke="#1D2B64"
                            strokeWidth={0.9}
                          />
                          <circle
                            cx={0}
                            cy={0}
                            r={isFourUp ? 4.3 : 3.5}
                            fill="#BAC8FF"
                            stroke="#1D2B64"
                            strokeWidth={0.9}
                          />
                        </g>
                        {/* Golden star & sparkle top-right */}
                        <polygon
                          points={buildStar5Points(
                            innerX + innerW - 16,
                            innerY + 16,
                            isFourUp ? 5.8 : 4.6,
                            isFourUp ? 2.6 : 2
                          )}
                          fill={palette.cornerAccentA}
                        />
                        <path
                          d={buildSparkle4Path(
                            innerX + innerW - 28,
                            innerY + 15,
                            isFourUp ? 3.4 : 2.8
                          )}
                          fill={palette.cornerAccentB}
                        />
                        <circle
                          cx={innerX + 31}
                          cy={innerY + 15}
                          r={1.5}
                          fill="#E55373"
                          opacity={0.75}
                        />
                      </g>
                    ) : (
                      <g>
                        <path
                          d={buildHeartPath(innerX + 16, innerY + 16, isFourUp ? 5 : 4)}
                          fill="#FFFFFF"
                          stroke={palette.cornerAccentA}
                          strokeWidth={1.1}
                        />
                        <path
                          d={buildSparkle4Path(
                            innerX + innerW - 16,
                            innerY + 16,
                            isFourUp ? 5.2 : 4.2
                          )}
                          fill="#FFFFFF"
                          stroke={palette.cornerAccentB}
                          strokeWidth={1.1}
                        />
                      </g>
                    )}

                    {/* Centerpiece Pure-Vector Illustration */}
                    <g transform={`translate(${artX.toFixed(2)}, ${artY.toFixed(2)}) scale(${artScale})`}>
                      <ValentineArtwork
                        punPreset={punPreset}
                        themeId={themeId}
                        palette={palette.artwork}
                      />
                    </g>

                    {/* Pun Headline (1 or 2 balanced lines) */}
                    {headlineLines.map((line, lineIdx) => (
                      <text
                        key={lineIdx}
                        x={cardCenterX}
                        y={headlineBaseY + lineIdx * headlineLineGap}
                        fill={palette.headlineFill}
                        fontFamily={palette.headlineFont}
                        fontSize={headlineFontSize}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {line}
                      </text>
                    ))}

                    {/* To: Recipient Field */}
                    <text
                      x={fieldLeftX}
                      y={toY}
                      fill={palette.labelFill}
                      fontFamily={palette.bodyFont}
                      fontSize={fieldFontSize}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      To:
                    </text>
                    <line
                      x1={toLineStart}
                      y1={toY + 2}
                      x2={fieldRightX}
                      y2={toY + 2}
                      stroke={palette.lineStroke}
                      strokeWidth={0.85}
                    />
                    {displayRecipient ? (
                      <text
                        x={toLineStart + 5}
                        y={toY - 0.5}
                        fill={palette.nameFill}
                        fontFamily={palette.bodyFont}
                        fontSize={nameFontSize}
                        fontWeight={600}
                        dominantBaseline="alphabetic"
                      >
                        {displayRecipient}
                      </text>
                    ) : null}

                    {/* From: Child Name Field */}
                    <text
                      x={fieldLeftX}
                      y={fromY}
                      fill={palette.labelFill}
                      fontFamily={palette.bodyFont}
                      fontSize={fieldFontSize}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      From:
                    </text>
                    <line
                      x1={fromLineStart}
                      y1={fromY + 2}
                      x2={fieldRightX}
                      y2={fromY + 2}
                      stroke={palette.lineStroke}
                      strokeWidth={0.85}
                    />
                    {displaySender ? (
                      <text
                        x={fromLineStart + 5}
                        y={fromY - 0.5}
                        fill={palette.nameFill}
                        fontFamily={palette.bodyFont}
                        fontSize={nameFontSize}
                        fontWeight={600}
                        dominantBaseline="alphabetic"
                      >
                        {displaySender}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {/* Dashed Cut / Trim Lines (Outer perimeter + interior grid dividers) */}
              <rect
                x={gridX}
                y={gridY}
                width={gridW}
                height={gridH}
                fill="none"
                stroke={palette.trimStroke}
                strokeWidth={0.85}
                strokeDasharray="4.5 3.5"
              />
              {/* Center vertical cut line */}
              <line
                x1={gridX + cardW}
                y1={gridY}
                x2={gridX + cardW}
                y2={gridY + gridH}
                stroke={palette.trimStroke}
                strokeWidth={0.85}
                strokeDasharray="4.5 3.5"
              />
              {/* Interior horizontal cut lines */}
              {Array.from({ length: rows - 1 }, (_, idx) => {
                const cutY = gridY + (idx + 1) * cardH;
                return (
                  <line
                    key={`hcut-${idx}`}
                    x1={gridX}
                    y1={cutY}
                    x2={gridX + gridW}
                    y2={cutY}
                    stroke={palette.trimStroke}
                    strokeWidth={0.85}
                    strokeDasharray="4.5 3.5"
                  />
                );
              })}

              {/* Footer Metadata & Conditional Free Watermark */}
              <text
                x={gridX}
                y={footerY}
                fill={palette.footerMutedFill}
                fontFamily={palette.metaFont}
                fontSize={8}
                dominantBaseline="alphabetic"
              >
                {`${layout} · ${paper.shortLabel} · Cut on dashed lines`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#999999"
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={gridX + gridW}
                y={footerY}
                fill={palette.footerStrongFill}
                fontFamily={palette.metaFont}
                fontSize={8}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageNumber} of ${totalPages}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}
