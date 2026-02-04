import { SVGProps } from "react";

export const LineTekLogo = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        width="512"
        height="512"
        fill="currentColor"
        {...props}
    >
        {/* L */}
        <rect x="120" y="80" width="70" height="270" />
        <rect x="120" y="280" width="160" height="70" />

        {/* L Circuit Lines */}
        <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <line x1="120" y1="110" x2="60" y2="110" />
            <line x1="120" y1="140" x2="80" y2="140" />
            <line x1="120" y1="170" x2="60" y2="170" />
            <line x1="120" y1="200" x2="80" y2="200" />
            <line x1="120" y1="230" x2="60" y2="230" />
            <line x1="120" y1="260" x2="80" y2="260" />
        </g>

        {/* L Circuit Dots */}
        <g>
            <circle cx="60" cy="110" r="5" />
            <circle cx="80" cy="140" r="5" />
            <circle cx="60" cy="170" r="5" />
            <circle cx="80" cy="200" r="5" />
            <circle cx="60" cy="230" r="5" />
            <circle cx="80" cy="260" r="5" />
        </g>

        {/* T */}
        <rect x="260" y="120" width="180" height="60" />
        <rect x="335" y="120" width="70" height="260" />

        {/* T Circuit Lines */}
        <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <line x1="440" y1="135" x2="485" y2="135" />
            <line x1="440" y1="165" x2="505" y2="165" />
            <line x1="440" y1="195" x2="485" y2="195" />
        </g>

        {/* T Circuit Dots */}
        <g>
            <circle cx="485" cy="135" r="5" />
            <circle cx="505" cy="165" r="5" />
            <circle cx="485" cy="195" r="5" />
        </g>
    </svg>
);
