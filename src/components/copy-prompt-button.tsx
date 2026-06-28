"use client";

import { Check, Clipboard } from "lucide-react";
import { useState } from "react";

type CopyPromptButtonProps = {
  prompt: string;
  label: string;
};

export function CopyPromptButton({ prompt, label }: CopyPromptButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      title={label}
      onClick={copyPrompt}
      className="inline-flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-sm font-semibold text-white transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-sun"
    >
      {copied ? <Check size={16} /> : <Clipboard size={16} />}
      {copied ? "Copied" : label}
    </button>
  );
}
