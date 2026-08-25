"use client";

import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function CopyButton({
  text,
  label,
  className = "",
}: {
  text: string;
  label: string;
  className?: string;
}) {
  const { copied, copy } = useCopyToClipboard();
  const isCopied = copied !== null;

  return (
    <button
      type="button"
      onClick={() => copy(text, label)}
      aria-label={`Copy ${label}`}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-base text-muted transition-colors hover:bg-surface-2 hover:text-foreground ${className}`}
    >
      {isCopied ? (
        <Check className="h-4 w-4 text-success" aria-hidden />
      ) : (
        <Copy className="h-4 w-4" aria-hidden />
      )}
      <span className="sr-only">{isCopied ? "Copied" : `Copy ${label}`}</span>
    </button>
  );
}
