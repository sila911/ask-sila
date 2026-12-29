import { TickCircle } from "iconsax-react";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";

export default function ThankYouModal({ isOpen, onClose }) {
  return (
    <GlassDialog
      open={Boolean(isOpen)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose?.();
      }}
    >
      <GlassDialogContent>
        <GlassDialogIcon className="text-emerald-500 dark:text-emerald-400">
          <TickCircle variant="Bold" />
        </GlassDialogIcon>
        <GlassDialogTitle>Question Sent</GlassDialogTitle>
        <GlassDialogDescription>
          Your question has been sent anonymously. Sila will answer it here soon.
        </GlassDialogDescription>
        <GlassDialogFooter>
          <GlassDialogClose variant="solid">Done</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}
