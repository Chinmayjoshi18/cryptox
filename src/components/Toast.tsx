import { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, TrendingUp } from 'lucide-react';
import { useToastStore } from '../store/useToastStore';

export default function Toast() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
}

interface ToastItemProps {
  toast: {
    id: string;
    type: 'success' | 'error' | 'info' | 'trade';
    title: string;
    message?: string;
    duration?: number;
  };
  onRemove: (id: string) => void;
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration || 4000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-success" />,
    error: <AlertCircle className="w-5 h-5 text-danger" />,
    info: <Info className="w-5 h-5 text-primary" />,
    trade: <TrendingUp className="w-5 h-5 text-success" />,
  };

  const backgrounds = {
    success: 'bg-success-bg border-success',
    error: 'bg-danger-bg border-danger',
    info: 'bg-primary/10 border-primary',
    trade: 'bg-success-bg border-success',
  };

  return (
    <div
      className={`${backgrounds[toast.type]} border-l-4 rounded-r-lg shadow-lg p-4 backdrop-blur-sm bg-dark-surface/95 animate-slide-in`}
    >
      <div className="flex items-start gap-3">
        {icons[toast.type]}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-dark-text">{toast.title}</h4>
          {toast.message && (
            <p className="text-xs text-dark-textSecondary mt-1">{toast.message}</p>
          )}
        </div>
        <button
          onClick={() => onRemove(toast.id)}
          className="text-dark-textSecondary hover:text-dark-text flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

