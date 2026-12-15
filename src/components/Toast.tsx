"use client";

import { CheckIcon } from "@/components/Icons";
import { useStore } from "@/components/StoreProvider";

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      {toast && (
        <div className="toast" key={toast.id}>
          <span className="toast-icon" aria-hidden="true">
            <CheckIcon />
          </span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
