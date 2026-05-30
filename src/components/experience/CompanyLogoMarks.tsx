/** Embedded logos — always render, no network fetch */

export function TcsLogoMark({ size = 52 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      role="img"
      aria-label="Tata Consultancy Services"
      className="shrink-0"
    >
      <rect width="52" height="52" rx="10" fill="#001F5B" />
      <text
        x="26"
        y="33"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="18"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        tcs
      </text>
    </svg>
  );
}

export const EMBEDDED_LOGO_IDS = {
  tcs: TcsLogoMark,
} as const;

export type EmbeddedLogoId = keyof typeof EMBEDDED_LOGO_IDS;
