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
    question: "Why did you build this?",
    answer:
      "I wanted an easy way for people to ask me things without overthinking it. Drop feedback or whatever you're curious about, and I'll reply when I get a chance.",
  },
  {
    value: "anonymous",
    question: "Is it safe to send questions anonymously?",
    answer:
      "Yes. Only the question text gets saved. The site doesn't track your identity, device info, or IP address.",
  },
  {
    value: "topics",
    question: "What kind of questions can I ask?",
    answer:
      "Pretty much anything. Ask about coding and career stuff, or just my hobbies and personal opinions. Casual banter is always fine too.",
  },
  {
    value: "timing",
    question: "How and when will my questions be answered?",
    answer:
      "Once you send a question, it goes straight to my dashboard and Telegram bot. As soon as I answer, it shows up in the Recently Asked feed. If you leave your Telegram handle, you'll get a ping when I reply.",
  },
  {
    value: "visibility",
    question: "Can anyone see my anonymous question?",
    answer:
      "Questions show up in the public feed after they're sent, and I can mark sensitive ones private during review if needed.",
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
