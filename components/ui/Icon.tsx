import type { SVGProps } from "react";

const paths = {
  compass: (
    <>
      <path d="M12 3v3" />
      <circle cx="12" cy="8" r="2" />
      <path d="M10.8 9.7 5 21M13.2 9.7 19 21M7.5 16h9" />
    </>
  ),
  map: (
    <>
      <path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5L9 4Z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V5l8-2v18M12 21V8l8 2.5V21M2 21h20" />
      <path d="M7 7.5h2M7 11h2M7 14.5h2M15 13h2M15 16.5h2" />
    </>
  ),
  stamp: (
    <>
      <path d="M9.5 3.5h5l-.8 6.5h-3.4l-.8-6.5Z" />
      <path d="M5 13.5h14l1 4H4l1-4ZM6 20.5h12" />
    </>
  ),
  ruler: (
    <>
      <path d="m3 16.5 13.5-13.5 4.5 4.5L7.5 21 3 16.5Z" />
      <path d="m7 12.5 2 2M10 9.5l1.5 1.5M13 6.5l2 2" />
    </>
  ),
  landmark: (
    <>
      <path d="M3 9.5 12 4l9 5.5H3ZM4 21h16M3 18h18" />
      <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="17" rx="1.5" />
      <path d="M9 4.5V3h6v1.5M8.5 10.5l1.5 1.5 3-3M8.5 16.5h7" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" />
    </>
  ),
  report: (
    <>
      <path d="M6 3h8.5L19 7.5V21H6V3Z" />
      <path d="M14 3v5h5M9 17v-3M12 17v-5.5M15 17v-2" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 2.5 8 12 13l9.5-5L12 3Z" />
      <path d="m2.5 12.5 9.5 5 9.5-5M2.5 16.5l9.5 5 9.5-5" />
    </>
  ),
  calculator: (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="1.5" />
      <path d="M8 6.5h8v3H8zM8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01" />
    </>
  ),
  cost: (
    <>
      <path d="M7 4h10M7 8.5h10M11 4c3 0 4.5 1.5 4.5 4.5S13.5 13 9.5 13H7l7.5 7" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4.5 3 3L20 7" />
      <path d="M16 7h4v4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.4" />
    </>
  ),
  handshake: (
    <>
      <path d="m11 8.5 2.6-2.1a2 2 0 0 1 2.3-.1L21 9.5v6.5h-2.5" />
      <path d="M3 16h2.5L11 20.5a1.5 1.5 0 0 0 2-2.1l1 .8a1.5 1.5 0 0 0 2-2.2l.5.4a1.5 1.5 0 0 0 1.9-2.3L13.5 10" />
      <path d="M3 9.5 8 6.5l3 2-2.5 2.5a1.5 1.5 0 0 0 2 2.2l2-1.5" />
    </>
  ),
  message: (
    <>
      <path d="M4 5.5h16v10.5H9l-5 4V5.5Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  phone: (
    <path d="M5 3.5h3.5l1.5 4.5-2.2 1.5a11 11 0 0 0 6.7 6.7l1.5-2.2 4.5 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.3-7-11.5a7 7 0 0 1 14 0C19 14.7 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20.5 5.3 16A8.5 8.5 0 1 1 8.3 19l-4.3 1.5Z" />
      <path d="M9.2 8.3c.3-.6.6-.6.9-.6h.6c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .5-.1.7l-.5.6c-.1.2-.1.4 0 .6a6 6 0 0 0 2.8 2.5c.2.1.4 0 .6-.1l.6-.7c.2-.2.4-.2.6-.1l1.8.8c.2.1.4.3.4.5v.5c0 .4-.2.9-.7 1.2-.6.4-1.6.6-3 .1a9.4 9.4 0 0 1-4.8-4.2c-.7-1.3-.7-2.5-.5-3Z" />
    </>
  ),
  arrowRight: <path d="M4 12h15.5M14 6.5l5.5 5.5-5.5 5.5" />,
  arrowUpRight: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  check: <path d="m4.5 12.5 4.5 4.5 10.5-10.5" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  close: <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />,
} as const;

export type IconName = keyof typeof paths;

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
