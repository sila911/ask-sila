import { useState, useRef, useEffect } from "react";
import { Shuffle, Send2, Refresh } from "iconsax-react";
import { Telegram } from "developer-icons";
import { motion } from "framer-motion";
import { GlassButton } from "@/components/liquid-glass";
import { toast } from "@/components/liquid-glass/glass-toast";
import { checkRateLimit, recordSubmission, validateQuestionText } from "../lib/spamFilter";
import { apiRequest } from "../lib/apiClient";
import NotifySheetModal from "./modals/NotifySheetModal";
import { sounds } from "../utils/soundEffects";

const QUESTIONS = [
  "What gets you out of bed every morning?",
  "First thing you clock about someone when you meet them?",
  "What's a red flag you lowkey find attractive?",
  "When you and your partner fight, what's the one rule you never break?",
  "Ideal weekend: rotting in bed or going outside?",
  "If you could text your younger self one sentence, what would it say?",
  "Drop some random lore about yourself most people don't know.",
  "Instant ick that kills your crush on the spot?",
  "What does a peak chill date night look like to you?",
  "Do you believe in love at first sight, or is that kinda delulu?",
  "Best dating advice anyone's ever given you?",
  "How can someone tell when you're really into them?",
  "Would you rather date your exact twin or your total opposite?",
  "Something underrated in a relationship that people sleep on?",
  "Any hobby you really want your partner to be into too?",
  "What makes a relationship last past the honeymoon phase?",
  "Do you catch feelings way too fast or take forever to open up?",
  "Biggest green flag that makes someone 10x more attractive?",
];

export default function QuestionForm({ onSuccess, onSubmitQuestion }) {
  const [question, setQuestion] = useState("");
  const [notifyHandle, setNotifyHandle] = useState("");
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const [isShuffling, setIsShuffling] = useState(false);
  const typingRef = useRef(null);

  useEffect(() => {
    return () => {
      if (typingRef.current) clearInterval(typingRef.current);
    };
  }, []);

  // Auto-cycling placeholder typing animation
  useEffect(() => {
    const texts = [
      "Ask Sila anything...",
      "Something on your mind to ask Sila?...",
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const currentText = texts[textIndex];
      if (isDeleting) {
        setPlaceholder(currentText.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setPlaceholder(currentText.substring(0, charIndex + 1));
        charIndex++;
      }

      let speed = isDeleting ? 30 : 60;
      if (!isDeleting && charIndex === currentText.length) {
        speed = 2200;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        speed = 400;
      }
      timeoutId = setTimeout(type, speed);
    };

    type();
    return () => clearTimeout(timeoutId);
  }, []);

  const handleShuffle = () => {
    sounds.playClick();
    if (typingRef.current) clearInterval(typingRef.current);
    setIsShuffling(true);
    setFormError("");

    let randomQuestion = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
    if (randomQuestion === question && QUESTIONS.length > 1) {
      randomQuestion = QUESTIONS.find((q) => q !== question) || randomQuestion;
    }

    setQuestion("");
    let currentText = "";
    let charIndex = 0;

    typingRef.current = setInterval(() => {
      if (charIndex < randomQuestion.length) {
        currentText += randomQuestion[charIndex];
        setQuestion(currentText);
        charIndex++;
      } else {
        clearInterval(typingRef.current);
        typingRef.current = null;
        setIsShuffling(false);
      }
    }, 18);
  };

  const handleTextChange = (e) => {
    if (typingRef.current) {
      clearInterval(typingRef.current);
      typingRef.current = null;
      setIsShuffling(false);
    }
    if (formError) setFormError("");
    setQuestion(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormError("");
    const nextQuestion = question.trim();
    if (!nextQuestion) {
      setFormError("Please write a question first.");
      return;
    }

    const rateCheck = checkRateLimit();
    if (!rateCheck.allowed) {
      const msg =
        rateCheck.message ||
        "You've asked 3 questions recently. Please slow down and try again in ~10 min.";
      setFormError(msg);
      toast.warning("Slow down a moment", { description: msg });
      return;
    }

    const textCheck = validateQuestionText(nextQuestion);
    if (!textCheck.isValid) {
      const errorMsg = textCheck.error || "Please enter a valid question.";
      setFormError(errorMsg);
      toast.error("Invalid question", { description: errorMsg });
      return;
    }

    const rawHandle = notifyHandle.replace(/\s+/g, "").replace(/^@+/, "").trim();
    const cleanNotifyHandle = rawHandle ? `@${rawHandle}` : null;

    setIsSubmitting(true);
    try {
      if (onSubmitQuestion) {
        await onSubmitQuestion(nextQuestion, cleanNotifyHandle);
      } else {
        await apiRequest("/questions", {
          method: "POST",
          body: { question: nextQuestion, notifyHandle: cleanNotifyHandle },
        });
      }

      recordSubmission();
      sounds.playSuccess();
      setQuestion("");
      setNotifyHandle("");
      setShowNotifyModal(false);
      onSuccess();
    } catch (error) {
      console.error(error);
      const errMsg =
        error?.message || "Cannot save question right now. Please try again.";
      setFormError(errMsg);
      toast.error("Could not send question", { description: errMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5">
      {/* Question Text Area with corner icon buttons */}
      <div className="relative">
        <textarea
          id="question"
          name="question"
          value={question}
          onChange={handleTextChange}
          rows={5}
          placeholder={placeholder}
          className="block w-full rounded-3xl p-4 sm:p-5 pb-16 sm:pb-16 bg-white/70 dark:bg-slate-900/40 hover:dark:bg-slate-900/50 focus:dark:bg-slate-900/60 backdrop-blur-2xl border border-white/80 dark:border-white/15 focus:outline-none resize-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400/60 focus:ring-2 focus:ring-cyan-400/40 focus:border-cyan-400/60 transition-all cause-medium text-sm sm:text-base leading-relaxed"
        />

        {/* Shuffle Random Prompt Button (bottom-left) */}
        <div className="absolute bottom-3 left-3 z-10">
          <GlassButton
            type="button"
            size="md"
            onClick={handleShuffle}
            aria-label="Random question inspiration"
            title="Random question inspiration"
            className="w-10 px-0!"
          >
            <motion.span
              animate={isShuffling ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="inline-flex items-center justify-center"
            >
              <Shuffle />
            </motion.span>
          </GlassButton>
        </div>

        {/* Icon-Only Send Button (bottom-right) */}
        <div className="absolute bottom-3 right-3 z-10">
          <GlassButton
            type="submit"
            size="md"
            material="tinted"
            disabled={isSubmitting || !question.trim()}
            aria-label="Send question"
            title="Send question"
            className="w-10 px-0! bg-cyan-500 text-white"
          >
            {isSubmitting ? (
              <Refresh className="animate-spin" />
            ) : (
              <Send2 className="-translate-x-[1px] translate-y-[1px]" />
            )}
          </GlassButton>
        </div>
      </div>

      {formError && (
        <p className="px-2 text-xs font-medium text-rose-500 dark:text-rose-400">
          {formError}
        </p>
      )}

      {/* Centered Compact "Notify me" Pill */}
      <div className="flex justify-center">
        <GlassButton
          type="button"
          size="sm"
          icon={<Telegram className="size-3.5 shrink-0" />}
          iconPosition="start"
          onClick={() => {
            sounds.playClick();
            setShowNotifyModal(true);
          }}
          material={notifyHandle ? "tinted" : "clear"}
          className={notifyHandle ? "bg-cyan-500/20 text-cyan-800 dark:text-cyan-200" : ""}
        >
          {notifyHandle || "Notify me"}
        </GlassButton>
      </div>

      <NotifySheetModal
        isOpen={showNotifyModal}
        onClose={() => setShowNotifyModal(false)}
        initialHandle={notifyHandle}
        onSaveHandle={(handle) => setNotifyHandle(handle)}
        onShowToast={(msg, type) => {
          if (type === "success") toast.success(msg);
          else if (type === "info") toast.info(msg);
          else toast.error(msg);
        }}
      />
    </form>
  );
}
