export default function CakeLogo({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M9 21.5C9 19.5 10.6 18 12.6 18H23.4C25.4 18 27 19.5 27 21.5V24.5C27 25.3 26.3 26 25.5 26H10.5C9.7 26 9 25.3 9 24.5V21.5Z"
        fill="currentColor"
      />
      <path
        d="M11 18C11 15.8 12.8 14 15 14H21C23.2 14 25 15.8 25 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="10.2" r="2.2" fill="currentColor" />
    </svg>
  );
}
