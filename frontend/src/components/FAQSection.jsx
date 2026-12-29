import { InfoCircle } from "iconsax-react";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { sounds } from "../utils/soundEffects";

const faqData = [
  {
    value: "why",
    question: "Why did I create this project?",
    answer:
      "I created this project to build a bridge for open, barrier-free communication. It allows you to ask me anything you want—whether it's feedback, curiosity, or general inquiries—giving you a dedicated space to share your thoughts.",
  },
  {
    value: "anonymous",
    question: "Is it safe to send questions anonymously?",
    answer:
      "Yes, absolutely. Your anonymity is fully preserved. The system stores questions without tracking your identity, device information, or IP address. Your privacy is guaranteed.",
  },
  {
    value: "topics",
    question: "What kind of questions can I ask?",
    answer:
      "You can ask about anything! From career advice, coding tips, and tech stacks, to my personal life, opinions, hobbies, and general thoughts. Friendly banter and casual questions are always welcome.",
  },
  {
    value: "timing",
    question: "How and when will my questions be answered?",
    answer:
      "Once a question is submitted, I review it in my admin workspace or Telegram bot. Public answers appear in real-time under the 'Recently Asked' feed—and if you add your Telegram handle, you'll get notified too.",
  },
  {
    value: "visibility",
    question: "Can anyone see my anonymous question?",
    answer:
      "Questions appear in the public feed once submitted and moderated, and I can also keep sensitive questions private during review for safety.",
  },
];

export default function FAQSection() {
  return (
    <section className="w-full mt-4 flex flex-col items-center gap-5">
      <div className="flex items-center justify-center w-full px-2">
        <h2 className="flex items-center justify-center gap-2 text-xl sm:text-3xl tracking-tight text-[color:var(--app-text)] font-bold">
          <InfoCircle className="text-cyan-500 w-6 h-6 sm:w-8 sm:h-8 shrink-0" />
          <span>
            Frequently Asked <span className="text-cyan-500">Questions</span>
          </span>
        </h2>
      </div>

      <GlassAccordion
        variant="tiles"
        collapsible
        onValueChange={() => sounds.playClick()}
        className="w-full"
      >
        {faqData.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value}>
            <GlassAccordionTrigger className="mali-semibold text-sm sm:text-base">
              {item.question}
            </GlassAccordionTrigger>
            <GlassAccordionContent className="mali-regular text-xs sm:text-sm leading-relaxed">
              {item.answer}
            </GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </section>
  );
}
