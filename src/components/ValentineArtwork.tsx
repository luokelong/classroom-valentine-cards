import React from 'react';
import type { PunPresetId, ThemeId } from '../types/print';

export interface ArtworkPalette {
  isColoring: boolean;
  stroke: string;
  primaryFill: string;
  secondaryFill: string;
  accentFill: string;
  heartFill: string;
  starFill: string;
  detailFill: string;
  surfaceFill: string;
}

export function buildHeartPath(cx: number, cy: number, s: number): string {
  const topDipY = cy - s * 0.28;
  const topPeakY = cy - s * 0.92;
  const bottomY = cy + s * 0.88;
  return [
    `M ${cx.toFixed(2)} ${bottomY.toFixed(2)}`,
    `C ${(cx - s * 1.15).toFixed(2)} ${(cy + s * 0.25).toFixed(2)}, ${(cx - s * 1.2).toFixed(2)} ${topPeakY.toFixed(2)}, ${(cx - s * 0.48).toFixed(2)} ${topPeakY.toFixed(2)}`,
    `C ${(cx - s * 0.14).toFixed(2)} ${topPeakY.toFixed(2)}, ${cx.toFixed(2)} ${(topDipY - s * 0.25).toFixed(2)}, ${cx.toFixed(2)} ${topDipY.toFixed(2)}`,
    `C ${cx.toFixed(2)} ${(topDipY - s * 0.25).toFixed(2)}, ${(cx + s * 0.14).toFixed(2)} ${topPeakY.toFixed(2)}, ${(cx + s * 0.48).toFixed(2)} ${topPeakY.toFixed(2)}`,
    `C ${(cx + s * 1.2).toFixed(2)} ${topPeakY.toFixed(2)}, ${(cx + s * 1.15).toFixed(2)} ${(cy + s * 0.25).toFixed(2)}, ${cx.toFixed(2)} ${bottomY.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function buildStar5Points(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

export function buildSparkle4Path(cx: number, cy: number, r: number): string {
  const q = r * 0.26;
  return [
    `M ${cx.toFixed(2)} ${(cy - r).toFixed(2)}`,
    `Q ${(cx + q).toFixed(2)} ${(cy - q).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)}`,
    `Q ${(cx + q).toFixed(2)} ${(cy + q).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)}`,
    `Q ${(cx - q).toFixed(2)} ${(cy + q).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)}`,
    `Q ${(cx - q).toFixed(2)} ${(cy - q).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)}`,
    'Z',
  ].join(' ');
}

function DinoIllustration({ palette }: { palette: ArtworkPalette }) {
  const sw = palette.isColoring ? 1.85 : 1.4;
  const strokeColor = palette.stroke;
  const bodyFill = palette.isColoring ? '#FFFFFF' : palette.primaryFill;
  const plateFill = palette.isColoring ? '#FFFFFF' : palette.starFill;
  const spotFill = palette.isColoring ? '#FFFFFF' : palette.secondaryFill;
  const heartFill = palette.isColoring ? '#FFFFFF' : palette.heartFill;
  const starFill = palette.isColoring ? '#FFFFFF' : palette.starFill;

  return (
    <g>
      {/* Subtle ground line */}
      <line
        x1={22}
        y1={75}
        x2={96}
        y2={75}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1 : 0.85}
        strokeLinecap="round"
        strokeDasharray={palette.isColoring ? '3 3' : undefined}
        opacity={palette.isColoring ? 0.5 : 0.25}
      />

      {/* Playful stars */}
      <polygon
        points={buildStar5Points(26, 24, 6.2, 2.8)}
        fill={starFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.4 : 0.9}
        strokeLinejoin="round"
      />
      <path
        d={buildSparkle4Path(42, 16, 4.2)}
        fill={palette.isColoring ? '#FFFFFF' : palette.accentFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.2 : 0.7}
        strokeLinejoin="round"
      />
      <polygon
        points={buildStar5Points(98, 52, 4.8, 2.2)}
        fill={starFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 0.8}
        strokeLinejoin="round"
      />

      {/* Back dorsal plates */}
      <path
        d="M 59 29 C 55 24, 61 20, 63 26 Z"
        fill={plateFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M 55 39 C 50 35, 54 29, 59 34 Z"
        fill={plateFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M 44 46 C 41 40, 48 38, 51 44 Z"
        fill={plateFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M 33 52 C 30 46, 37 44, 40 50 Z"
        fill={plateFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinejoin="round"
      />

      {/* Friendly chubby brontosaurus body */}
      <path
        d="M 22 65 C 27 65, 31 59, 36 52 C 42 44, 51 44, 56 42 C 59 35, 61 23, 66 19 C 72 14, 83 15, 86 22 C 88 26, 85 31, 79 32 C 74 33, 72 32, 70 35 C 68 41, 69 50, 70 57 C 71 61, 70 66, 68 74 L 60 74 L 59 66 L 47 66 L 46 74 L 38 74 C 38 69, 37 66, 33 67 C 27 69, 21 68, 22 65 Z"
        fill={bodyFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cute coloring-in spots on dino body */}
      <circle
        cx={46}
        cy={55}
        r={4.2}
        fill={spotFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.4 : 0.9}
      />
      <circle
        cx={56}
        cy={58}
        r={2.8}
        fill={spotFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.4 : 0.9}
      />
      <circle
        cx={37}
        cy={59}
        r={2.2}
        fill={spotFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 0.8}
      />

      {/* Eye, blush cheek, and happy smile */}
      <circle cx={75} cy={22.5} r={2.1} fill={strokeColor} />
      {!palette.isColoring ? (
        <circle cx={78.5} cy={26.5} r={2.3} fill={palette.heartFill} opacity={0.4} />
      ) : null}
      <path
        d="M 76.5 28.2 Q 80.5 30.8 84 27.6"
        fill="none"
        stroke={strokeColor}
        strokeWidth={1.4}
        strokeLinecap="round"
      />

      {/* Floating Valentine Heart */}
      <path
        d={buildHeartPath(97, 25, 9.5)}
        fill={heartFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
    </g>
  );
}

function RocketIllustration({ palette }: { palette: ArtworkPalette }) {
  const sw = palette.isColoring ? 1.85 : 1.35;
  const strokeColor = palette.stroke;
  const bodyFill = palette.isColoring ? '#FFFFFF' : '#FFFFFF';
  const noseFill = palette.isColoring ? '#FFFFFF' : palette.primaryFill;
  const finFill = palette.isColoring ? '#FFFFFF' : palette.heartFill;
  const flameFill = palette.isColoring ? '#FFFFFF' : palette.starFill;
  const planetFill = palette.isColoring ? '#FFFFFF' : palette.secondaryFill;

  return (
    <g>
      {/* Ringed planet top right */}
      <g transform="translate(95, 25) rotate(-18)">
        <ellipse
          cx={0}
          cy={0}
          rx={15.5}
          ry={4.6}
          fill="none"
          stroke={strokeColor}
          strokeWidth={palette.isColoring ? 1.5 : 1.2}
        />
        <circle
          cx={0}
          cy={0}
          r={8.2}
          fill={planetFill}
          stroke={strokeColor}
          strokeWidth={sw}
        />
        <path
          d="M -14.8 1.5 C -8 5.2, 8 5.2, 14.8 1.5"
          fill="none"
          stroke={strokeColor}
          strokeWidth={palette.isColoring ? 1.5 : 1.2}
          strokeLinecap="round"
        />
      </g>

      {/* Stars & sparkle */}
      <polygon
        points={buildStar5Points(24, 23, 5.8, 2.6)}
        fill={palette.isColoring ? '#FFFFFF' : palette.starFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.35 : 0.85}
        strokeLinejoin="round"
      />
      <path
        d={buildSparkle4Path(96, 56, 5.2)}
        fill={palette.isColoring ? '#FFFFFF' : palette.starFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 0.8}
        strokeLinejoin="round"
      />
      <path
        d={buildHeartPath(24, 56, 6.2)}
        fill={palette.isColoring ? '#FFFFFF' : palette.heartFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.4 : 0.9}
        strokeLinejoin="round"
      />

      {/* Tilted retro rocket */}
      <g transform="translate(56, 42) rotate(18)">
        {/* Flame puff */}
        <path
          d="M -5.5 20 C -7 27, -2 32, 0 34 C 2 32, 7 27, 5.5 20 Z"
          fill={flameFill}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Side fins */}
        <path
          d="M -11 6 C -19 10, -20 18, -18 22 C -14 20, -11 18, -9 17 Z"
          fill={finFill}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d="M 11 6 C 19 10, 20 18, 18 22 C 14 20, 11 18, 9 17 Z"
          fill={finFill}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Thruster base */}
        <rect
          x={-7.5}
          y={16.5}
          width={15}
          height={4.2}
          rx={1.5}
          fill={noseFill}
          stroke={strokeColor}
          strokeWidth={sw}
        />

        {/* Rocket main hull */}
        <path
          d="M 0 -27 C 11 -17, 13.5 -2, 10.5 16.5 L -10.5 16.5 C -13.5 -2, -11 -17, 0 -27 Z"
          fill={bodyFill}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Nose cone color band */}
        <path
          d="M 0 -27 C 6.2 -21.5, 9.5 -15, 10.6 -10 L -10.6 -10 C -9.5 -15, -6.2 -21.5, 0 -27 Z"
          fill={noseFill}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Porthole window with mini Valentine heart */}
        <circle
          cx={0}
          cy={2}
          r={7.8}
          fill={palette.isColoring ? '#FFFFFF' : palette.surfaceFill}
          stroke={strokeColor}
          strokeWidth={sw}
        />
        <path
          d={buildHeartPath(0, 2.4, 4.4)}
          fill={palette.isColoring ? '#FFFFFF' : palette.heartFill}
          stroke={strokeColor}
          strokeWidth={palette.isColoring ? 1.3 : 0.85}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

function WheelieIllustration({ palette }: { palette: ArtworkPalette }) {
  const sw = palette.isColoring ? 1.85 : 1.4;
  const strokeColor = palette.stroke;
  const carFill = palette.isColoring ? '#FFFFFF' : palette.primaryFill;
  const windowFill = palette.isColoring ? '#FFFFFF' : palette.surfaceFill;
  const wheelFill = palette.isColoring ? '#FFFFFF' : palette.detailFill;
  const hubFill = palette.isColoring ? '#FFFFFF' : '#FFFFFF';
  const heartFill = palette.isColoring ? '#FFFFFF' : palette.heartFill;
  const starFill = palette.isColoring ? '#FFFFFF' : palette.starFill;

  return (
    <g>
      {/* Road line */}
      <line
        x1={18}
        y1={73}
        x2={104}
        y2={73}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1 : 0.85}
        strokeLinecap="round"
        strokeDasharray="4 3"
        opacity={palette.isColoring ? 0.5 : 0.3}
      />

      {/* Trailing Valentine hearts behind car */}
      <path
        d={buildHeartPath(18, 49, 5.8)}
        fill={heartFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.4 : 0.9}
        strokeLinejoin="round"
      />
      <path
        d={buildHeartPath(23, 33, 4.5)}
        fill={palette.isColoring ? '#FFFFFF' : palette.secondaryFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 0.85}
        strokeLinejoin="round"
      />
      <polygon
        points={buildStar5Points(98, 25, 5.2, 2.3)}
        fill={starFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 0.85}
        strokeLinejoin="round"
      />

      {/* Cute rounded buggy car silhouette */}
      <path
        d="M 29 61 L 29 51 C 29 45, 34 43, 39 42 L 46 28 C 50 22, 68 22, 74 29 L 81 42 C 90 43, 96 47, 96 54 L 96 61 C 96 63, 94 64, 91 64 L 33 64 C 30 64, 29 63, 29 61 Z"
        fill={carFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinejoin="round"
      />

      {/* Window with divider */}
      <path
        d="M 44 41 L 50 30 C 53 26.5, 65.5 26.5, 69.5 31 L 75 41 Z"
        fill={windowFill}
        stroke={strokeColor}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <line
        x1={59.5}
        y1={27}
        x2={59.5}
        y2={41}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.5 : 1.2}
      />

      {/* Cute headlight & front smile */}
      <ellipse
        cx={91.5}
        cy={51.5}
        rx={2.8}
        ry={3.5}
        fill={starFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 1}
      />
      <circle cx={63.5} cy={50} r={1.4} fill={strokeColor} />

      {/* Left wheel with heart hubcap */}
      <circle
        cx={44}
        cy={63.5}
        r={9.5}
        fill={wheelFill}
        stroke={strokeColor}
        strokeWidth={sw}
      />
      <circle
        cx={44}
        cy={63.5}
        r={5.4}
        fill={hubFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 0.9}
      />
      <path
        d={buildHeartPath(44, 63.7, 3.1)}
        fill={heartFill}
        stroke={palette.isColoring ? strokeColor : 'none'}
        strokeWidth={palette.isColoring ? 1 : 0}
      />

      {/* Right wheel with heart hubcap */}
      <circle
        cx={80}
        cy={63.5}
        r={9.5}
        fill={wheelFill}
        stroke={strokeColor}
        strokeWidth={sw}
      />
      <circle
        cx={80}
        cy={63.5}
        r={5.4}
        fill={hubFill}
        stroke={strokeColor}
        strokeWidth={palette.isColoring ? 1.3 : 0.9}
      />
      <path
        d={buildHeartPath(80, 63.7, 3.1)}
        fill={heartFill}
        stroke={palette.isColoring ? strokeColor : 'none'}
        strokeWidth={palette.isColoring ? 1 : 0}
      />
    </g>
  );
}

function CustomThemeIllustration({
  themeId,
  palette,
}: {
  themeId: ThemeId;
  palette: ArtworkPalette;
}) {
  if (themeId === 'dino-valentine') {
    return <DinoIllustration palette={palette} />;
  }
  if (themeId === 'cosmic-space') {
    return <RocketIllustration palette={palette} />;
  }

  const sw = palette.isColoring ? 1.85 : 1.3;
  const strokeColor = palette.stroke;

  if (palette.isColoring) {
    // Ink Saver: fun coloring-in nested heart with stars
    return (
      <g>
        <polygon
          points={buildStar5Points(24, 28, 6.2, 2.8)}
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <polygon
          points={buildStar5Points(96, 30, 5.4, 2.4)}
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d={buildSparkle4Path(29, 60, 4.8)}
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <path
          d={buildSparkle4Path(92, 58, 5.2)}
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <path
          d={buildHeartPath(60, 43, 27)}
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d={buildHeartPath(60, 43, 17)}
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth={1.3}
          strokeDasharray="3.5 3"
          strokeLinejoin="round"
        />
        <path
          d={buildHeartPath(60, 43, 8.5)}
          fill="#FFFFFF"
          stroke={strokeColor}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </g>
    );
  }

  // Sweet Hearts: layered flat-vector Valentine heart cluster
  return (
    <g>
      <circle cx={27} cy={58} r={2.2} fill={palette.secondaryFill} />
      <circle cx={93} cy={56} r={2.5} fill={palette.accentFill} />
      <circle cx={34} cy={22} r={2} fill={palette.heartFill} />

      <g transform="rotate(-14 38 42)">
        <path
          d={buildHeartPath(38, 42, 15.5)}
          fill={palette.secondaryFill}
          stroke={strokeColor}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
      </g>
      <g transform="rotate(14 84 36)">
        <path
          d={buildHeartPath(84, 36, 12.5)}
          fill={palette.accentFill}
          stroke={strokeColor}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
      </g>
      <path
        d={buildHeartPath(60, 45, 24)}
        fill={palette.heartFill}
        stroke={strokeColor}
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <path
        d={buildHeartPath(60, 45, 11)}
        fill="#FFF5F7"
        stroke="none"
      />
    </g>
  );
}

export interface ValentineArtworkProps {
  punPreset: PunPresetId;
  themeId: ThemeId;
  palette: ArtworkPalette;
}

export function ValentineArtwork({
  punPreset,
  themeId,
  palette,
}: ValentineArtworkProps) {
  if (punPreset === 'dino-mite') {
    return <DinoIllustration palette={palette} />;
  }
  if (punPreset === 'out-of-world') {
    return <RocketIllustration palette={palette} />;
  }
  if (punPreset === 'wheelie-friends') {
    return <WheelieIllustration palette={palette} />;
  }
  return <CustomThemeIllustration themeId={themeId} palette={palette} />;
}
