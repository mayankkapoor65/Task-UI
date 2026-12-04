interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 28 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        width="28"
        height="28"
        rx="6"
        className="fill-light-surface-container-high dark:fill-dark-surface-container stroke-light-outline-variant dark:stroke-dark-outline-variant"
      />
      <path
        d="M8 9.5H15.5C17.433 9.5 19 11.067 19 13C19 14.933 17.433 16.5 15.5 16.5H11.5V20"
        stroke="#4D8EFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15 16.5L19.5 20" stroke="#A078FF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="8" cy="20" r="1.5" fill="#6EE7B7" />
    </svg>
  );
}

