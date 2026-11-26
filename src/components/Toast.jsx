import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { hideToast } from "../store/uiSlice";

export default function Toast() {
  const toast = useSelector((s) => s.ui.toast);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dispatch(hideToast()), 3000);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      {toast && (
        <div key={toast.id} className="toast-in pointer-events-auto flex items-center gap-4 rounded-xl bg-ink px-5 py-3 text-sm text-white shadow-lg">
          <span>{toast.message}</span>
          {toast.link && (
            <Link to={toast.link.to} onClick={() => dispatch(hideToast())} className="font-semibold text-turmeric hover:underline">
              {toast.link.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
