"use client";

import { useStore } from "@/components/StoreProvider";

export default function SkipLink() {
  const { t } = useStore();
  return (
    <a className="skip-link" href="#main">
      {t.common.skipToMain}
    </a>
  );
}
