import type { SVGProps } from 'react';

export function LoomoLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 25"
      width="100"
      height="25"
      {...props}
    >
      <text
        x="0"
        y="20"
        fontFamily="'Playfair Display', serif"
        fontSize="24"
        fontWeight="bold"
        fill="hsl(var(--foreground))"
      >
        Loomo
      </text>
    </svg>
  );
}
