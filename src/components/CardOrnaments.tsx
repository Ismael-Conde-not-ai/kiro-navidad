// Static decoration shared by every theme. Each theme stylesheet decides which
// layers are visible and how they are coloured, so this markup never branches on theme.

const STARS = [
  { x: 40, y: 60, s: 1 },
  { x: 330, y: 40, s: 0.7 },
  { x: 340, y: 150, s: 1.2 },
  { x: 25, y: 210, s: 0.6 },
  { x: 300, y: 300, s: 0.8 },
  { x: 60, y: 380, s: 1.1 },
  { x: 200, y: 25, s: 0.5 },
  { x: 360, y: 440, s: 0.6 },
  { x: 120, y: 470, s: 0.7 },
] as const;

const BULBS = [
  { x: 30, y: 22 },
  { x: 85, y: 38 },
  { x: 140, y: 48 },
  { x: 200, y: 51 },
  { x: 260, y: 48 },
  { x: 315, y: 38 },
  { x: 370, y: 22 },
] as const;

const SNOWFLAKES = 14;

const STAR_PATH = 'M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3Z';

export function CardOrnaments() {
  return (
    <div className="card__decor" aria-hidden="true">
      <span className="decor-glow decor-glow--a" />
      <span className="decor-glow decor-glow--b" />

      <svg
        className="decor-stars"
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        {STARS.map(({ x, y, s }) => (
          <path
            key={`${x}-${y}`}
            className="decor-star"
            d={STAR_PATH}
            transform={`translate(${x} ${y}) scale(${s})`}
          />
        ))}
      </svg>

      <svg
        className="decor-lights"
        viewBox="0 0 400 70"
        preserveAspectRatio="none"
        focusable="false"
      >
        <path className="decor-lights__wire" d="M-5 8 Q200 80 405 8" />
        {BULBS.map(({ x, y }) => (
          <g key={x} className="decor-bulb" transform={`translate(${x} ${y})`}>
            <rect className="decor-bulb__cap" x="-3" y="-2" width="6" height="5" rx="1" />
            <ellipse className="decor-bulb__glass" cx="0" cy="10" rx="6" ry="9" />
          </g>
        ))}
      </svg>

      <svg className="decor-tree" viewBox="0 0 200 240" focusable="false">
        <path
          className="decor-tree__layer"
          d="M100 30 150 100H120L165 160H130L180 215H20L70 160H35L80 100H50Z"
        />
        <rect className="decor-tree__trunk" x="88" y="215" width="24" height="22" rx="3" />
        <path
          className="decor-tree__star"
          d="M100 6 106 20 121 21 109 30 113 45 100 37 87 45 91 30 79 21 94 20Z"
        />
        <circle className="decor-tree__bauble" cx="85" cy="125" r="6" />
        <circle className="decor-tree__bauble" cx="122" cy="150" r="6" />
        <circle className="decor-tree__bauble" cx="70" cy="190" r="6" />
        <circle className="decor-tree__bauble" cx="135" cy="195" r="6" />
      </svg>

      <span className="decor-snow">
        {Array.from({ length: SNOWFLAKES }, (_, index) => (
          <span key={index} className="decor-snow__flake" />
        ))}
      </span>
    </div>
  );
}
