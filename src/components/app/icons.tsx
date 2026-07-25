import type { SVGProps } from 'react';

/**
 * GASLYGO LPG gas cylinder icon.
 * Matches the branded cylinder used across the official Gaslygo interfaces:
 * a valve/handle collar on top and a rounded-shoulder tank body.
 */
export function GasCylinder({
  size = 24,
  strokeWidth = 1.9,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number }) {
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
      {...props}
    >
      {/* valve stem */}
      <path d="M10.5 2h3" />
      {/* valve collar */}
      <path d="M9.5 4.4h5" />
      {/* cylinder body with rounded shoulders */}
      <path d="M8.6 6.2C7.6 7 7 8.3 7 9.7V19a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V9.7c0-1.4-.6-2.7-1.6-3.5" />
      <path d="M8.6 6.2h6.8" />
      {/* body band */}
      <path d="M7 12.4h10" />
    </svg>
  );
}
