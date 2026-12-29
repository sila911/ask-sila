import { Danger } from "iconsax-react";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  questionText,
  title = "Delete this question?",
  message,
}) {
  const description =
    message ||
    (questionText
      ? `“${questionText}” will be removed from all public feeds.`
      : "This question will be removed from all public feeds.");

  return (
    <GlassDialog
      alert
      open={Boolean(isOpen)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose?.();
      }}
    >
      <GlassDialogContent>
        <GlassDialogIcon className="text-rose-500">
          <Danger variant="Bold" />
        </GlassDialogIcon>
        <GlassDialogTitle>{title}</GlassDialogTitle>
        <GlassDialogDescription>{description}</GlassDialogDescription>
        <GlassDialogFooter>
          <GlassDialogClose>Cancel</GlassDialogClose>
          <GlassDialogClose
            variant="solid"
            onClick={() => {
              onConfirm?.();
            }}
          >
            Delete Question
          </GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}
