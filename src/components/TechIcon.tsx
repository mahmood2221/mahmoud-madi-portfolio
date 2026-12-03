import type { SVGProps } from 'react';

interface TechIconProps extends SVGProps<SVGSVGElement> {
  id: string;
}

export function TechIcon({ id, className = 'h-5 w-5', ...props }: TechIconProps) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <path d="M4.1 3h15.8l-1.4 16.2L12 21l-6.5-1.8L4.1 3zm12.8 4.4H7.2l.2 2.4h9.3l-.7 7.1-4 1.1-4-1.1-.3-2.9h2.3l.1 1.3 1.9.5 1.9-.5.3-3H7.1L6.5 5h10.9l-.5 2.4z" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <path d="M4.1 3h15.8l-1.4 16.2L12 21l-6.5-1.8L4.1 3zm12.9 4.2H7l.2 2.3h7.3l-.2 2.1H8.9l.2 2.2h5l-.3 2.5-1.8.5-1.8-.5-.1-1.3H7.8l.2 3 4 1.1 4-1.1 1-11.8z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <path d="M3 3h18v18H3V3zm10.4 13.7c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.3-.8c.2.4.5.6.8.6.4 0 .7-.2.7-.8v-4.2h1.3v4.1zm4.8.2c0 1.3-.9 2-2.3 2-1.2 0-2-.5-2.5-1.3l1.2-.8c.3.5.7.8 1.3.8.6 0 .9-.2.9-.6 0-.4-.3-.6-1-.9l-.4-.2c-1.1-.4-1.7-1-1.7-2.1 0-1.1.9-1.9 2.2-1.9 1 0 1.7.3 2.1 1.1l-1.1.7c-.3-.4-.6-.6-1-.6s-.7.2-.7.5c0 .4.2.6.9.9l.4.2c1.2.5 1.7 1 1.7 2.2z" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} {...props}>
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} {...props}>
          <ellipse cx="12" cy="12" rx="10" ry="6.5" />
          <path d="M6.8 14V9.8h1.8c.9 0 1.4.5 1.4 1.3s-.5 1.3-1.4 1.3H6.8M11.6 14V8.5m0 2h1.6c.7 0 1.1.4 1.1 1.2V14m2.1 0V9.8h1.8c.9 0 1.4.5 1.4 1.3s-.5 1.3-1.4 1.3h-1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={className} {...props}>
          <path d="M3 7l4-2.2L11 7v4.5l4-2.3 4 2.3V16l-8 4.5L3 16V7z" />
          <path d="M3 7l4 2.3 4-2.3M7 9.3V14l4 2.2v4.3M11 16.2l4-2.2 4-2.5M15 9.2v4.8" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className={className} {...props}>
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
          <path d="M9.5 15V9.5l5 5.5V9.5" strokeLinecap="round" />
        </svg>
      );
    case 'rest-api':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
          <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 5l-4 14" />
        </svg>
      );
    case 'websockets':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
          <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} {...props}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="9" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h4.6a3 3 0 0 1 3 3v0" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <path d="M12 2C6.475 2 2 6.475 2 12a9.99 9.99 0 0 0 6.838 9.488c.5.087.687-.213.687-.475 0-.238-.012-1.025-.012-1.863-2.513.463-3.163-.612-3.363-1.175-.112-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.012-.663.787-.012 1.35.725 1.537 1.025.9 1.512 2.338 1.087 2.913.825.087-.65.35-1.087.637-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.388-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.28 9.28 0 0 1 5 0c1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.687 0 3.838-2.338 4.688-4.563 4.938.363.312.675.912.675 1.85 0 1.337-.012 2.412-.012 2.75 0 .262.187.575.687.475A10.01 10.01 0 0 0 22 12c0-5.525-4.475-10-10-10z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className={className} {...props}>
          <path d="M17.5 3.5L21 5.2v13.6l-3.5 1.7L9 13.5l-4.5 3.4L3 15.7V8.3l1.5-1.2L9 10.5l8.5-7z" />
          <path d="M17.5 3.5v17" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} {...props}>
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3V3zM9 9h3v6H9a3 3 0 0 1 0-6zM9 15h3v3a3 3 0 1 1-3-3z" />
          <circle cx="15" cy="12" r="3" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M14.5 9.5L9.5 14.5M10.5 8.5l5 5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
        </svg>
      );
  }
}
