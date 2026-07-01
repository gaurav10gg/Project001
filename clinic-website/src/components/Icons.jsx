// Hand-drawn-style line icons — custom, so nothing reads as generic Font Awesome.
const base = {
  viewBox: "0 0 32 32",
  className: "line-icon",
  "aria-hidden": true,
  focusable: false,
};

export const Tooth = (p) => (
  <svg {...base} {...p}>
    <path d="M8.2 5.6C5.4 6.6 4.3 9.7 5 13.2c.6 3 .9 4.1 1 6.9.1 2.5.6 5.4 1.6 6.7.9 1.2 2.1.7 2.6-.9.5-1.7.9-4.6 1.4-6.2.4-1.3 1-2 2.4-2s2 .7 2.4 2c.5 1.6.9 4.5 1.4 6.2.5 1.6 1.7 2.1 2.6.9 1-1.3 1.5-4.2 1.6-6.7.1-2.8.4-3.9 1-6.9.7-3.5-.4-6.6-3.2-7.6-2.4-.9-4-.1-5.8.6-1.8-.7-3.4-1.5-5.8-.6Z" />
  </svg>
);

export const Leaf = (p) => (
  <svg {...base} {...p}>
    <path d="M25.5 5.5C15 5 6.5 10 6 20c-.3 4.2 1.6 7 1.6 7" />
    <path d="M25.5 5.5c1 8.5-3.5 17.5-13.5 18.5-2.4.2-4.5-.4-4.5-.4" />
    <path d="M9 22C13 16 18 12 24 9.5" />
  </svg>
);

export const Droplet = (p) => (
  <svg {...base} {...p}>
    <path d="M16 4.5c4 5.5 8 9.6 8 14.2 0 4.6-3.6 8.3-8 8.3s-8-3.7-8-8.3c0-4.6 4-8.7 8-14.2Z" />
    <path d="M12 18.5c.2 2.4 1.8 4.2 4 4.6" />
  </svg>
);

export const Sparkle = (p) => (
  <svg {...base} {...p}>
    <path d="M16 4c.6 5.9 2.1 8.4 8 9-5.9.6-7.4 3.1-8 9-.6-5.9-2.1-8.4-8-9 5.9-.6 7.4-3.1 8-9Z" />
    <path d="M25.5 6.5c.2 2 .7 2.8 2.7 3-2 .2-2.5 1-2.7 3-.2-2-.7-2.8-2.7-3 2-.2 2.5-1 2.7-3Z" />
  </svg>
);

export const Shield = (p) => (
  <svg {...base} {...p}>
    <path d="M16 4 7 7v7c0 6 4 10 9 12 5-2 9-6 9-12V7l-9-3Z" />
    <path d="m12 15.5 3 3 5-6" />
  </svg>
);

export const Feather = (p) => (
  <svg {...base} {...p}>
    <path d="M23 6c-6 0-13 4-14 12l-3 8" />
    <path d="M23 6c1 6-2 13-9 14l-6 .5" />
    <path d="M20 9 11 18" />
  </svg>
);

export const Certificate = (p) => (
  <svg {...base} {...p}>
    <circle cx="16" cy="12" r="7" />
    <path d="M12 17.5 10 28l6-3 6 3-2-10.5" />
    <path d="m13 12 2 2 4-4" />
  </svg>
);

export const Heart = (p) => (
  <svg {...base} {...p}>
    <path d="M16 26C7 20 4 15 4 11a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 4-3 9-12 15Z" />
  </svg>
);

export const Phone = (p) => (
  <svg {...base} {...p}>
    <path d="M8 4h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1.2-1 2.2-2.2 2C15.5 26.6 5.4 16.5 4 9.2 3.8 8 4.8 7 6 7" />
  </svg>
);

export const Pin = (p) => (
  <svg {...base} {...p}>
    <path d="M16 4c4.6 0 8.5 3.6 8.5 8.3 0 5.9-8.5 15.7-8.5 15.7S7.5 18.2 7.5 12.3C7.5 7.6 11.4 4 16 4Z" />
    <circle cx="16" cy="12.3" r="3" />
  </svg>
);

export const Clock = (p) => (
  <svg {...base} {...p}>
    <circle cx="16" cy="16" r="12" />
    <path d="M16 9v7l5 3" />
  </svg>
);

export const Mail = (p) => (
  <svg {...base} {...p}>
    <rect x="5" y="8" width="22" height="16" rx="2" />
    <path d="m5 10 11 8 11-8" />
  </svg>
);

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M6 16h20" />
    <path d="m18 8 8 8-8 8" />
  </svg>
);

export const ArrowsLR = (p) => (
  <svg {...base} {...p}>
    <path d="m10 10-5 6 5 6" />
    <path d="m22 10 5 6-5 6" />
    <path d="M6 16h20" />
  </svg>
);

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="M6 16.5 13 23 26 9" />
  </svg>
);

export const Star = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9L12 2.5Z" />
  </svg>
);

export const IconByName = {
  tooth: Tooth,
  leaf: Leaf,
  droplet: Droplet,
  sparkle: Sparkle,
  shield: Shield,
  feather: Feather,
  certificate: Certificate,
  heart: Heart,
};
