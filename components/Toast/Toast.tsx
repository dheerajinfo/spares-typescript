import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

type ToastProps = {
  message: string;
  onClose: () => void;
  duration?: number;
};

function Toast({ message, onClose, duration = 2000 }: ToastProps) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onCloseRef.current();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [duration]);

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-16 z-200 flex justify-center px-4">
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="toast-enter w-[min(92vw,34rem)] rounded-md border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 shadow-lg"
      >
        {message}
      </div>
    </div>,
    document.body,
  );
}

export default Toast;
