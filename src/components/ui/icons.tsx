import { useId } from "react";

/** Seta pixelada 6×10 dos botões vermelhos (cinco pontos em ">"). */
export function PixelArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 6 10" width={6} height={10} className={className} aria-hidden fill="currentColor">
      <circle cx="1" cy="1" r="1" />
      <circle cx="3" cy="3" r="1" />
      <circle cx="5" cy="5" r="1" />
      <circle cx="3" cy="7" r="1" />
      <circle cx="1" cy="9" r="1" />
    </svg>
  );
}

/** Check verde em quadrado arredondado das listas de benefícios. */
export function CheckBadge({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="-1 -1 21 21" width={21} height={21} fill="none" className={className} aria-hidden>
      <rect width="19" height="19" rx="6" fill={`url(#${id})`} fillOpacity="0.8" />
      <path
        d="M5.71875 10.1875L8.125 12.5938L13.625 7.09375"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id={id} x1="9.5" y1="0" x2="9.5" y2="19" gradientUnits="userSpaceOnUse">
          <stop stopColor="#26F906" />
          <stop offset="1" stopColor="#1BAE04" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Check verde em círculo branco das pílulas do cartão vermelho. */
export function CheckCircle({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 37 37" width={37} height={37} className={className} aria-hidden>
      <circle cx="18.5" cy="18.5" r="18.5" fill="#fff" />
      <defs>
        <linearGradient id={id} x1="0.4975" x2="0.5025" y1="0" y2="1">
          <stop offset="0" stopColor="rgb(38,249,6)" />
          <stop offset="1" stopColor="rgb(27,174,4)" />
        </linearGradient>
      </defs>
      <circle cx="18.5" cy="18.5" r="9.5" fill={`url(#${id})`} />
      <path
        d="M 14.719 19.188 L 17.125 21.594 L 22.625 16.094"
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UserIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} fill="none" className={className} aria-hidden>
      <path
        d="M8 10C10.2091 10 12 8.20914 12 6C12 3.79086 10.2091 2 8 2C5.79086 2 4 3.79086 4 6C4 8.20914 5.79086 10 8 10Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 13.5C3.21063 11.4081 5.40937 10 8 10C10.5906 10 12.7894 11.4081 14 13.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarFour({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} className={className} aria-hidden fill="currentColor">
      <path d="M15 8a1.04 1.04 0 0 1-.66.94l-3.96 1.44-1.44 3.96a1 1 0 0 1-1.88 0L5.62 10.38 1.66 8.94a1 1 0 0 1 0-1.88l3.96-1.44L7.06 1.66a1 1 0 0 1 1.88 0l1.44 3.96 3.96 1.44A1.04 1.04 0 0 1 15 8Z" />
    </svg>
  );
}

/** Divisória 1px #262626 dos cartões de plano. */
export function Divider({ className }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 381 3" preserveAspectRatio="none" height={3} className={className} aria-hidden fill="none">
      <line y1="0.5" x2="378.667" y2="0.5" stroke="#262626" />
    </svg>
  );
}
