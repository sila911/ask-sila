import { useState, useEffect } from "react";
import { CloseCircle } from "iconsax-react";
import { Telegram } from "developer-icons";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";

export default function NotifySheetModal({
  isOpen,
  onClose,
  initialHandle = "",
  onSaveHandle,
  onShowToast,
}) {
  const [handleInput, setHandleInput] = useState("");

  useEffect(() => {
    if (isOpen) {
      const clean = initialHandle ? initialHandle.replace(/^@+/, "") : "";
      setHandleInput(clean);
    }
  }, [isOpen, initialHandle]);

  const handleKeyDown = (e) => {
    if (e.key === " " || e.code === "Space") {
      e.preventDefault();
      onShowToast?.("Spaces are not allowed in Telegram username.", "error");
      return;
    }

    if (
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !/^[a-zA-Z0-9_@]$/.test(e.key)
    ) {
      e.preventDefault();
      onShowToast?.(
        "Only English letters (a-z), numbers (0-9), and underscores (_) are allowed.",
        "error"
      );
    }
  };

  const handleInputChange = (e) => {
    const rawVal = e.target.value;

    if (/\s/.test(rawVal)) {
      onShowToast?.("Spaces were removed from Telegram username.", "error");
    }

    if (/[^a-zA-Z0-9_@]/.test(rawVal)) {
      onShowToast?.(
        "Only English letters (a-z), numbers (0-9), and underscores (_) are allowed.",
        "error"
      );
    }

    const cleaned = rawVal
      .replace(/\s+/g, "")
      .replace(/[^a-zA-Z0-9_@]/g, "")
      .replace(/^@+/, "");

    setHandleInput(cleaned);
  };

  const handleSave = (e) => {
    const clean = handleInput.trim().replace(/^@+/, "");
    if (!clean) {
      if (initialHandle) {
        onSaveHandle("");
        onShowToast?.("Telegram notification removed.", "info");
        onClose?.();
        return;
      }
      e.preventDefault();
      onShowToast?.("Telegram username must be at least 3 characters.", "error");
      return;
    }

    if (clean.length < 3) {
      e.preventDefault();
      onShowToast?.("Telegram username must be at least 3 characters.", "error");
      return;
    }

    onSaveHandle(`@${clean}`);
    onShowToast?.(`Telegram username saved: @${clean}`, "success");
    onClose?.();
  };

  return (
    <GlassDialog
      open={Boolean(isOpen)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose?.();
      }}
    >
      <GlassDialogContent>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Telegram className="size-8 shrink-0" />
            <GlassDialogTitle className="truncate">
              Telegram Notification
            </GlassDialogTitle>
          </div>
          <GlassDialogClose
            aria-label="Close"
            className="!h-8 !w-8 !px-0 shrink-0 rounded-full"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </GlassDialogClose>
        </div>

        <GlassDialogDescription>
          Get notified on Telegram the moment Sila answers your question.
        </GlassDialogDescription>

        <form method="dialog" className="flex flex-col gap-3" onSubmit={handleSave}>
          <div className="-mx-2 flex h-12 items-center gap-1.5 rounded-full bg-current/8 pl-5 pr-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#3291FF]">
            <span className="font-bold opacity-60 select-none">@</span>
            <input
              name="telegramHandle"
              type="text"
              aria-label="Telegram username"
              value={handleInput}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="yourusername"
              maxLength={32}
              pattern="[a-zA-Z0-9_]{3,32}"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              className="w-full min-w-0 bg-transparent outline-none placeholder:opacity-50"
            />
            {handleInput && (
              <button
                type="button"
                onClick={() => setHandleInput("")}
                aria-label="Clear Telegram username"
                className="inline-flex size-7 shrink-0 items-center justify-center rounded-full opacity-55 transition-opacity hover:opacity-100 cursor-pointer"
              >
                <CloseCircle size={18} variant="Bold" />
              </button>
            )}
          </div>
          <p className="text-xs opacity-60">
            Letters (a–z), numbers (0–9), and underscores (_) only.
          </p>

          <GlassDialogFooter>
            <GlassDialogClose type="submit" variant="solid">
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </form>
      </GlassDialogContent>
    </GlassDialog>
  );
}
