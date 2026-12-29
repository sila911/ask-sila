import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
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
        <img
          src="/icons/3d/question_sent_3d.png"
          alt="Question sent"
          loading="eager"
          decoding="async"
          className="w-36 h-36 sm:w-40 sm:h-40 -my-3 mx-auto object-contain select-none pointer-events-none drop-shadow-[0_10px_20px_rgba(16,185,129,0.28)]"
        />
        <GlassDialogTitle className="text-center">Question Sent</GlassDialogTitle>
        <GlassDialogDescription className="text-center">
          Your question has been sent anonymously. Sila will answer it here soon.
        </GlassDialogDescription>
        <GlassDialogFooter>
          <GlassDialogClose variant="solid">Done</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}
