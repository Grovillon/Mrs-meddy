const Shine = ({ d, w = 9 }: { d: string; w?: number }) => (
  <path d={d} fill="none" stroke="#fff" strokeOpacity="0.62" strokeWidth={w} strokeLinecap="round" />
);

/** Her olive oil, standing on its own baseline: 180 wide, 430 tall. */
export function OilBottle({ id }: { id: string }) {
  const glass = "M62 60H118V120C118 160 156 176 156 226V404C156 420 146 430 130 430H50C34 430 24 420 24 404V226C24 176 62 160 62 120Z";
  return (
    <g>
      <clipPath id={`${id}-oil`}><path d={glass} /></clipPath>
      <path d={glass} fill="#dfe3b4" />
      <g clipPath={`url(#${id}-oil)`}>
        <g className="oil-level">
          <path d="M-30 146C40 153 130 139 210 146V480H-30Z" fill="#cdb83f" />
          <path d="M-30 146C40 153 130 139 210 146V156C130 149 40 163 -30 156Z" fill="#e6d774" />
        </g>
        <path d="M112 100C120 160 150 180 150 240V440H170V60H112Z" fill="#8d8a2a" fillOpacity="0.38" />
      </g>
      <path d="M24 262H156V372H24Z" fill="#fffaf0" />
      <path d="M126 262H156V372H126Z" fill="#e9dfc8" fillOpacity="0.7" />
      <path d="M58 344C76 330 100 306 122 286" fill="none" stroke="#7d9a5a" strokeWidth="4.5" strokeLinecap="round" />
      <g fill="#94ac7c">
        <ellipse cx="74" cy="318" rx="16" ry="6.5" transform="rotate(20 74 318)" />
        <ellipse cx="96" cy="298" rx="16" ry="6.5" transform="rotate(14 96 298)" />
        <ellipse cx="98" cy="326" rx="16" ry="6.5" transform="rotate(-74 98 326)" />
      </g>
      <ellipse cx="80" cy="346" rx="10" ry="13" fill="#7a5469" transform="rotate(-18 80 346)" />
      <path d="M58 58H122V74H58Z" fill="#b9bf86" />
      <path d="M70 20C70 14 74 12 80 12H100C106 12 110 14 110 20L112 60H68Z" fill="#cf9c62" />
      <path d="M96 12H100C106 12 110 14 110 20L112 60H96Z" fill="#a87440" fillOpacity="0.55" />
      <Shine d="M42 236V254M42 384V404" />
    </g>
  );
}
