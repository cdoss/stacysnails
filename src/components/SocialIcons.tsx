import { SALON_CONFIG } from '../data/salonConfig';

interface SocialIconsProps {
  size?: 'sm' | 'md';
}

export function SocialIcons({ size = 'md' }: SocialIconsProps) {
  const buttonSize = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11';
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  const links = [
    {
      name: 'Facebook',
      href: SALON_CONFIG.facebookUrl,
      ariaLabel: "Visit Stacy's Nails & Spa on Facebook",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconSize}
          aria-hidden="true"
        >
          <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.27 0-3.82 1.38-3.82 3.92v2.18H7.86v2.96h2.57V21h3.07Z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: SALON_CONFIG.instagramUrl,
      ariaLabel: "Visit Stacy's Nails & Spa on Instagram",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconSize}
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: 'Yelp',
      href: SALON_CONFIG.yelpUrl,
      ariaLabel: "Visit Stacy's Nails & Spa on Yelp",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconSize}
          aria-hidden="true"
        >
          <path d="M11.17 3.05c-.47-.14-.97.18-.97.68v6.97c0 .54.63.84 1.05.5l1.62-1.32c.38-.31.5-.84.29-1.29l-1.99-5.54ZM9.73 12.64l-5.6-1.78c-.48-.15-.97.23-.91.73l.32 2.66c.05.42.44.72.86.66l5.42-.85c.56-.09.76-.81.33-1.18l-.42-.24Zm.72 2.4-3.7 4.58c-.31.39-.17.97.29 1.17l2.43 1.05c.39.17.85.01 1.05-.36l1.73-5.16c.18-.53-.34-1.04-.87-.84l-.93-.44Zm3.23-.78 4.96 3.16c.42.27.98.06 1.13-.41l.76-2.55c.12-.41-.09-.85-.48-1.01l-5.34-1.03c-.55-.11-.99.45-.75.96l-.28.88Zm-.14-2.16 5.4-2.31c.46-.2.64-.76.38-1.19l-1.38-2.27c-.22-.36-.69-.5-1.07-.32l-4.29 3.44c-.44.35-.32 1.05.21 1.22l.75 1.43Z" />
        </svg>
      ),
    },
    {
      name: 'Google',
      href: SALON_CONFIG.googleBookingUrl,
      ariaLabel: "Find Stacy's Nails & Spa on Google",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconSize}
          aria-hidden="true"
        >
          <path d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.48-1.71 4.35-5.27 4.35-3.17 0-5.76-2.62-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.01.77 3.7 1.43l2.52-2.43C16.78 4.12 14.68 3.2 12.17 3.2 7.21 3.2 3.2 7.21 3.2 12.5s4.01 9.3 8.97 9.3c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.48l.71-.45Z" />
        </svg>
      ),
    },
  ];

  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {links.map((item) => (
        <li key={item.name}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            title={item.name}
            className={`inline-flex ${buttonSize} items-center justify-center rounded-md border border-[#E3DFEC] bg-white text-[#1A1822] transition-colors hover:border-[#6B4C9A] hover:text-[#6B4C9A]`}
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
