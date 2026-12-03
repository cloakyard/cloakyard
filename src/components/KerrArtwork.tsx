import "../styles/kerr-artwork.css";

export function KerrArtwork() {
  return (
    <svg className="kerr-artwork" viewBox="0 0 360 190" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="kerr-light" x1="0" y1="0.25" x2="1" y2="0.65">
          <stop stopColor="#a95c50" />
          <stop offset=".23" stopColor="#df9264" />
          <stop offset=".46" stopColor="#ffe9b8" />
          <stop offset=".63" stopColor="#edba83" />
          <stop offset=".84" stopColor="#bd7862" />
          <stop offset="1" stopColor="#816076" />
        </linearGradient>
        <radialGradient id="kerr-horizon" cx=".4" cy=".32" r=".72">
          <stop stopColor="#121620" />
          <stop offset=".78" stopColor="#1b1b25" />
          <stop offset="1" stopColor="#493843" />
        </radialGradient>
        <path
          id="kerr-disk"
          fillRule="evenodd"
          d="M31 95a149 27 0 1 0 298 0 149 27 0 1 0-298 0Zm38 0a111 16 0 1 1 222 0 111 16 0 1 1-222 0Z"
        />
        <clipPath id="kerr-near">
          <path d="M26 95h308v48H26z" />
        </clipPath>
      </defs>
      <g className="kerr-view">
        <g className="kerr-disk">
          <use href="#kerr-disk" fill="url(#kerr-light)" />
        </g>
        {/* Light from the far side bends around the shadow of the black hole. */}
        <path
          d="M112 83c14-2 19-16 25-27 10-18 24-29 43-29 22 0 37 14 47 34 5 10 11 18 23 22-16 0-26-8-35-23-9-15-21-23-35-23-17 0-29 11-39 27-8 14-16 19-29 19Z"
          fill="url(#kerr-light)"
        />
        <path
          d="M123 84c14-4 17-19 27-31 8-10 18-16 30-16 15 0 27 9 35 23 6 10 11 18 21 23-10 2-14 6-18 16h-77c-5-9-9-13-18-15Z"
          fill="url(#kerr-horizon)"
        />
        <circle
          cx="180"
          cy="93"
          r="43"
          fill="url(#kerr-horizon)"
          stroke="url(#kerr-light)"
          strokeWidth="1.8"
        />
        <path
          d="M145 59c10-19 22-26 35-26 15 0 27 8 36 23"
          fill="none"
          stroke="#fff0c9"
          strokeOpacity=".8"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <g className="kerr-disk">
          <g clipPath="url(#kerr-near)">
            <use href="#kerr-disk" fill="url(#kerr-light)" />
            <ellipse
              cx="180"
              cy="95"
              rx="138"
              ry="24"
              fill="none"
              stroke="#fff1cb"
              strokeWidth="1.3"
              strokeOpacity=".82"
            />
            <ellipse
              cx="180"
              cy="95"
              rx="119"
              ry="19"
              fill="none"
              stroke="#925d58"
              strokeOpacity=".52"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
