type IconProps = { className?: string };

// Lucide no longer ships brand marks, so these are simple inline SVGs.

export function FacebookIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M13.5 21v-7.5h2.53l.38-2.93H13.5V8.7c0-.85.24-1.43 1.45-1.43h1.55V4.65a20.8 20.8 0 0 0-2.26-.12c-2.24 0-3.77 1.37-3.77 3.88v2.16H7.94v2.93h2.53V21h3.03Z" />
    </svg>
  );
}

export function MessengerIcon({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2.5C6.62 2.5 2.5 6.43 2.5 11.53c0 2.67 1.1 4.98 2.88 6.57.15.13.24.32.25.52l.05 1.63a.76.76 0 0 0 1.07.67l1.82-.8c.15-.07.33-.08.49-.04.84.23 1.73.35 2.94.35 5.38 0 9.5-3.93 9.5-9.03S17.38 2.5 12 2.5Zm5.7 7.1-2.79 4.43a1.43 1.43 0 0 1-2.06.38l-2.22-1.66a.57.57 0 0 0-.69 0l-3 2.27c-.4.3-.92-.17-.65-.6l2.79-4.43a1.43 1.43 0 0 1 2.06-.38l2.22 1.66c.2.15.48.15.69 0l3-2.27c.4-.3.92.17.65.6Z" />
    </svg>
  );
}
