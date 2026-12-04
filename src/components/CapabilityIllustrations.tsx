import { CapabilityId } from '../data/capabilities';

interface CapabilityIllustrationProps {
  id: CapabilityId;
}

export function CapabilityIllustration({ id }: CapabilityIllustrationProps) {
  switch (id) {
    case 'governance':
      return (
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M22 6L34 11V21C34 29 28.8 35.5 22 38C15.2 35.5 10 29 10 21V11L22 6Z"
            stroke="#4D8EFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16 21H28" stroke="#A078FF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 16H26" stroke="#4D8EFF" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="22" cy="27" r="2.5" stroke="#6EE7B7" strokeWidth="1.5" />
        </svg>
      );
    case 'observability':
      return (
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="11" width="14" height="4" rx="1.5" stroke="#4D8EFF" strokeWidth="1.5" />
          <rect x="14" y="20" width="20" height="4" rx="1.5" stroke="#A078FF" strokeWidth="1.5" />
          <rect x="10" y="29" width="18" height="4" rx="1.5" stroke="#4D8EFF" strokeWidth="1.5" />
          <path d="M32 13H36V22" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'context':
      return (
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="22" r="4" stroke="#A078FF" strokeWidth="1.5" />
          <circle cx="11" cy="12" r="2.5" stroke="#4D8EFF" strokeWidth="1.5" />
          <circle cx="33" cy="12" r="2.5" stroke="#4D8EFF" strokeWidth="1.5" />
          <circle cx="11" cy="32" r="2.5" stroke="#6EE7B7" strokeWidth="1.5" />
          <circle cx="33" cy="32" r="2.5" stroke="#4D8EFF" strokeWidth="1.5" />
          <path
            d="M13 14L19 19.5M31 14L25 19.5M13 30L19 24.5M31 30L25 24.5"
            stroke="#8C909F"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'inference':
      return (
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="18" width="8" height="8" rx="2" stroke="#4D8EFF" strokeWidth="1.5" />
          <rect x="28" y="9" width="8" height="7" rx="1.5" stroke="#A078FF" strokeWidth="1.5" />
          <rect x="28" y="18.5" width="8" height="7" rx="1.5" stroke="#4D8EFF" strokeWidth="1.5" />
          <rect x="28" y="28" width="8" height="7" rx="1.5" stroke="#6EE7B7" strokeWidth="1.5" />
          <path
            d="M16 22H28M16 22L28 12.5M16 22L28 31.5"
            stroke="#8C909F"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

