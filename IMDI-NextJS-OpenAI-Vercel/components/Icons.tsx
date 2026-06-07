import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const Icons = {
  plus: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M12 5v14M5 12h14" />
    </IconBase>
  ),
  search: (props: IconProps) => (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </IconBase>
  ),
  plug: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M9 8V4m6 4V4M7 8h10v3a5 5 0 0 1-10 0V8Zm5 8v4" />
    </IconBase>
  ),
  automation: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
      <circle cx="12" cy="12" r="3" />
    </IconBase>
  ),
  folder: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M3.5 6.5h6l2 2h9v10h-17v-12Z" />
    </IconBase>
  ),
  agent: (props: IconProps) => (
    <IconBase {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20a7 7 0 0 1 14 0M4 4l2 2m14-2-2 2" />
    </IconBase>
  ),
  shop: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M4 9h16l-2-5H6L4 9Zm1 0v11h14V9M9 20v-6h6v6" />
    </IconBase>
  ),
  terminal: (props: IconProps) => (
    <IconBase {...props}>
      <path d="m5 7 4 5-4 5m7 0h7" />
    </IconBase>
  ),
  brain: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M9.5 4A3.5 3.5 0 0 0 6 7.5c0 .3 0 .6.1.8A3.5 3.5 0 0 0 7.5 15H9m5.5-11A3.5 3.5 0 0 1 18 7.5c0 .3 0 .6-.1.8a3.5 3.5 0 0 1-1.4 6.7H15M9 4v16m6-16v16M9 9h3m0 6h3" />
    </IconBase>
  ),
  file: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M6 3h8l4 4v14H6V3Zm8 0v5h5M9 13h6m-6 4h6" />
    </IconBase>
  ),
  settings: (props: IconProps) => (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 13.5v-3l-2-.7-.7-1.7.9-1.9-2.1-2.1-1.9.9-1.7-.7L10.5 2h-3l-.7 2-1.7.7-1.9-.9-2.1 2.1.9 1.9-.7 1.7-2 .7v3l2 .7.7 1.7-.9 1.9 2.1 2.1 1.9-.9 1.7.7.7 2h3l.7-2 1.7-.7 1.9.9 2.1-2.1-.9-1.9.7-1.7 2-.7Z" transform="translate(2)" />
    </IconBase>
  ),
  phone: (props: IconProps) => (
    <IconBase {...props}>
      <rect x="7.5" y="2.5" width="9" height="19" rx="2.2" />
      <path d="M10.5 5h3M11 18.5h2" />
    </IconBase>
  ),
  message: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M4 5h16v11H8l-4 4V5Z" />
    </IconBase>
  ),
  more: (props: IconProps) => (
    <IconBase {...props}>
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </IconBase>
  ),
  menu: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </IconBase>
  ),
  close: (props: IconProps) => (
    <IconBase {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </IconBase>
  ),
  send: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </IconBase>
  ),
  package: (props: IconProps) => (
    <IconBase {...props}>
      <path d="m4 7 8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7m-8 4v10" />
    </IconBase>
  ),
  logout: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M10 5H5v14h5m4-4 4-3-4-3m4 3H9" />
    </IconBase>
  ),
  chevron: (props: IconProps) => (
    <IconBase {...props}>
      <path d="m9 18 6-6-6-6" />
    </IconBase>
  ),
  trash: (props: IconProps) => (
    <IconBase {...props}>
      <path d="M4 7h16M9 7V4h6v3m-9 0 1 14h10l1-14M10 11v6m4-6v6" />
    </IconBase>
  ),
  edit: (props: IconProps) => (
    <IconBase {...props}>
      <path d="m4 20 4.2-1 10.6-10.6-3.2-3.2L5 15.8 4 20Zm10.6-13.8 3.2 3.2" />
    </IconBase>
  ),
};
