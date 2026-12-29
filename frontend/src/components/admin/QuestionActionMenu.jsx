import {
  Eye,
  EyeSlash,
  Edit2,
  Trash,
  Magicpen,
  Copy,
  AttachSquare,
} from "iconsax-react";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";

export default function QuestionActionMenu({
  question,
  onViewDetails,
  onToggleVisibility,
  onTogglePin,
  onEdit,
  onAnswer,
  onDelete,
  onCopy,
  hideDetailsOption = false,
}) {
  return (
    <GlassDropdownMenu over="edge">
      <GlassDropdownMenuTrigger
        aria-label="Question actions"
        className="w-10 !px-0"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <circle cx="19" cy="12" r="1.5" fill="currentColor" />
          <circle cx="5" cy="12" r="1.5" fill="currentColor" />
        </svg>
      </GlassDropdownMenuTrigger>

      <GlassDropdownMenuContent>
        {!hideDetailsOption && onViewDetails && (
          <GlassDropdownMenuItem onSelect={() => onViewDetails(question)}>
            <Eye variant="Linear" />
            Details
          </GlassDropdownMenuItem>
        )}

        <GlassDropdownMenuItem
          onSelect={() => onToggleVisibility?.(question.id, !question.is_hidden)}
        >
          {!question.is_hidden ? <EyeSlash variant="Linear" /> : <Eye variant="Linear" />}
          {!question.is_hidden ? "Make Private" : "Make Public"}
        </GlassDropdownMenuItem>

        <GlassDropdownMenuItem
          onSelect={() => onTogglePin?.(question.id, !question.is_pinned)}
        >
          <AttachSquare variant="Linear" />
          {question.is_pinned ? "Unpin Question" : "Pin to Top"}
        </GlassDropdownMenuItem>

        {onAnswer && (
          <GlassDropdownMenuItem onSelect={() => onAnswer(question)}>
            <Magicpen variant="Linear" />
            Answer in Studio
          </GlassDropdownMenuItem>
        )}

        {onCopy && (
          <GlassDropdownMenuItem onSelect={() => onCopy(question)}>
            <Copy variant="Linear" />
            Copy Text
          </GlassDropdownMenuItem>
        )}

        {onEdit && (
          <GlassDropdownMenuItem onSelect={() => onEdit(question)}>
            <Edit2 variant="Linear" />
            Edit Question
          </GlassDropdownMenuItem>
        )}

        {onDelete && (
          <>
            <GlassDropdownMenuSeparator />
            <GlassDropdownMenuItem destructive onSelect={() => onDelete(question)}>
              <Trash variant="Linear" />
              Delete
            </GlassDropdownMenuItem>
          </>
        )}
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  );
}
