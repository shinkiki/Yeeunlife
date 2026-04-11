import { SVGProps } from "react";

export function LogoSVG(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="20" cy="20" r="20" fill="#FFFBEB" />
      <path
        d="M20 8C20 8 26 14 26 20C26 26 20 32 20 32C20 32 14 26 14 20C14 14 20 8 20 8Z"
        fill="#D97706"
        opacity="0.8"
      />
      <path
        d="M8 20C8 20 14 14 20 14C26 14 32 20 32 20C32 20 26 26 20 26C14 26 8 20 8 20Z"
        fill="#F59E0B"
        opacity="0.9"
      />
      <circle cx="20" cy="20" r="3" fill="#FFF" />
    </svg>
  );
}
