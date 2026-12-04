import { AlertCircle, CheckCircle2, Clock, Lock } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    bg: 'bg-[#ECFDF5]',
    text: 'text-[#008A2E]',
    Icon: CheckCircle2,
  },
  warning: {
    bg: 'bg-[#FFFBEB]',
    text: 'text-[#B45309]',
    Icon: Clock,
  },
  error: {
    bg: 'bg-[#FEF2F2]',
    text: 'text-[#D32F2F]',
    Icon: AlertCircle,
  },
  locked: {
    bg: 'bg-[#F3F4F6]',
    text: 'text-[#4B5563]',
    Icon: Lock,
  },
  info: {
    bg: 'bg-[#EFF6FF]',
    text: 'text-[#2563EB]',
    Icon: CheckCircle2,
  },
};

export function StatusBadge({ label, variant = 'info', className = '' }) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.info;
  const { Icon } = style;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${style.bg} ${style.text} ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
