// Luna's original artwork with living eyes laid exactly over the painted ones.
// The shapes below are traced from public/luna/luna-desk.png (789 x 603), and
// all movement is CSS (see .luna-figure in globals.css), so it needs no script.
const LEFT_EYE = 'M193 229H391L389 234 386 240 385 246 383 252 380 258 377 264 375 270 371 276 367 282 361 288 354 294 346 300 334 306 313 312 294 315 275 312 255 306 242 300 232 294 225 288 219 282 214 276 209 270 206 264 203 258 201 252 199 246 198 240 196 234z';
const RIGHT_EYE = 'M443 239H632L629 245 627 251 626 257 625 263 623 269 620 275 615 281 611 287 605 293 599 299 591 305 580 311 565 317 538 321 513 317 496 311 484 305 475 299 469 293 463 287 459 281 455 275 452 269 449 263 447 257 446 251 445 245z';

function Eye({ id, shape, pupil, lid }) {
  const [x, y] = pupil;
  const [left, top, width] = lid;
  return (
    <g clipPath={`url(#${id})`}>
      {/* a hair larger than the eye, so a closed lid hides the painted edge */}
      <clipPath id={id}><path d={shape} style={{ transformBox: 'fill-box', transformOrigin: '50% 0', transform: 'scale(1.03)' }} /></clipPath>
      <path d={shape} fill="url(#luna-white)" />
      <g className="luna-pupil"><circle cx={x} cy={y} r="47" fill="url(#luna-ink)" /></g>
      <ellipse className="luna-cheek" cx={left + width / 2} cy={top + 158} rx={width * 0.62} ry="62" fill="#18A3B1" />
      <g className="luna-lid">
        <rect x={left} y={top} width={width} height="100" fill="#1AA5B3" />
        <rect x={left} y={top + 62} width={width} height="9" fill="#1B1D1C" />
      </g>
    </g>
  );
}

// Nest it in another SVG by passing x, y, width and height.
export function LunaEyes(props) {
  return (
    <svg className="luna-eyes" viewBox="0 0 789 603" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="luna-white" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFC9BF" /><stop offset=".35" stopColor="#E3DDD4" /><stop offset="1" stopColor="#EDE8E0" />
        </linearGradient>
        <radialGradient id="luna-ink" cx=".4" cy=".45">
          <stop offset="0" stopColor="#2A2C2B" /><stop offset="1" stopColor="#171918" />
        </radialGradient>
      </defs>
      <Eye id="luna-eye-l" shape={LEFT_EYE} pupil={[339, 240]} lid={[186, 229, 212]} />
      <Eye id="luna-eye-r" shape={RIGHT_EYE} pupil={[581, 250]} lid={[436, 239, 204]} />
    </svg>
  );
}

export default function LunaFigure() {
  return (
    <div className="luna-figure">
      <img src="/luna/luna-desk.png" alt="Luna" width="789" height="603" />
      <LunaEyes />
    </div>
  );
}
