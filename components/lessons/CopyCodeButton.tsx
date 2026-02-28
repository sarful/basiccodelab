"use client";

import { useState } from "react";

type Props = {
  code: string;
};

export function CopyCodeButton({ code }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="focus-ring rounded-lg border border-text/15 bg-bg px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/10"
      aria-label="Copy code example"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
