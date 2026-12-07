import { siWhatsapp } from 'simple-icons';

interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={siWhatsapp.path} />
    </svg>
  );
}
