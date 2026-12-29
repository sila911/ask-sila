import { useState, useRef, useEffect } from "react";
import { Shuffle } from "iconsax-react";
import { Telegram } from "developer-icons";
import { motion } from "framer-motion";
import { GlassActionButton, GlassButton } from "@/components/liquid-glass";
import { toast } from "@/components/liquid-glass/glass-toast";
import { checkRateLimit, recordSubmission, validateQuestionText } from "../lib/spamFilter";
import { apiRequest } from "../lib/apiClient";
import NotifySheetModal from "./modals/NotifySheetModal";
import { sounds } from "../utils/soundEffects";

const QUESTIONS = [
  "What motivates you every day?",
  "What is the first thing you notice about someone when you meet them? 👁️",
  "What is a 'red flag' in a partner that you secretly like? 🚩",
  "What is the most important rule for resolving arguments in a relationship?",
  "What's your favorite way to spend a weekend?",
  "What advice would you give your younger self?",
  "What is something people don't know about you?",
  "What’s your absolute biggest dealbreaker in a relationship?",
  "What is your idea of a perfect, low-key date night? 🕯️",
  "Do you believe in love at first sight, or does it take time to build? 💘",
  "What is the best relationship advice you've ever received?",
  "How do you usually express affection in a relationship (love languages)? 💬",
  "Would you rather date someone who is exactly like you, or your complete opposite?",
  "What is something you think is underrated in a healthy relationship?",
  "What's a hobby or interest you would love to share with a partner? 🎨",
  "In your opinion, what is the key to maintaining a strong long-term relationship?",
  "Are you the type to fall fast and hard, or do you take things slow and steady? 🐢",
  "What is a green flag in a person that immediately makes them more attractive? 💚",
];

export default function QuestionForm({ onSuccess, onSubmitQuestion }) {
  const [question, setQuestion] = useState("");
  const [notifyHandle, setNotifyHandle] = useState("");
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [formError, setFormError] = useState("");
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

  const submitQuestionAsync = async () => {
    setFormError("");
    const nextQuestion = question.trim();
    if (!nextQuestion) {
      throw new Error("Please write a question first.");
    }

    const rateCheck = checkRateLimit();
    if (!rateCheck.allowed) {
      const msg =
        rateCheck.message ||
        "You've asked 3 questions recently. Please slow down and try again in ~10 min.";
      setFormError(msg);
      toast.warning("Slow down a moment", { description: msg });
      throw new Error(msg);
    }

    const textCheck = validateQuestionText(nextQuestion);
    if (!textCheck.isValid) {
      const errorMsg = textCheck.error || "Please enter a valid question.";
      setFormError(errorMsg);
      toast.error("Invalid question", { description: errorMsg });
      throw new Error(errorMsg);
    }

    const rawHandle = notifyHandle.replace(/\s+/g, "").replace(/^@+/, "").trim();
    const cleanNotifyHandle = rawHandle ? `@${rawHandle}` : null;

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
      throw error;
    }
  };

  return (
    <div className="mt-4 flex flex-col gap-3">
      {/* Question Text Area */}
      <div className="relative">
        <textarea
          id="question"
          name="question"
          value={question}
          onChange={handleTextChange}
          rows={4}
          placeholder={placeholder}
          className="w-full rounded-3xl p-4 sm:p-5 bg-white/70 dark:bg-slate-900/40 hover:dark:bg-slate-900/50 focus:dark:bg-slate-900/60 backdrop-blur-2xl border border-white/80 dark:border-white/15 focus:outline-none resize-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400/60 focus:ring-2 focus:ring-cyan-400/40 focus:border-cyan-400/60 transition-all cause-medium text-sm sm:text-base leading-relaxed"
        />
        {formError && (
          <p className="mt-1.5 px-2 text-xs font-medium text-rose-500 dark:text-rose-400">
            {formError}
          </p>
        )}
      </div>

      {/* Uniform 40px (md) Liquid Glass Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GlassButton
            type="button"
            size="md"
            onClick={handleShuffle}
            aria-label="Random question inspiration"
            className="w-10 !px-0"
          >
            <motion.span
              animate={isShuffling ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="inline-flex items-center justify-center"
            >
              <Shuffle />
            </motion.span>
          </GlassButton>

          <GlassButton
            type="button"
            size="md"
            icon={<Telegram className="size-4 shrink-0" />}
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

        {/* Single primary async action button for the home screen */}
        <GlassActionButton
          size="md"
          material="tinted"
          className="bg-cyan-500 text-white"
          pendingLabel="Sending"
          successLabel="Sent"
          errorLabel="Send"
          resetAfter={2200}
          disabled={!question.trim()}
          onAction={submitQuestionAsync}
        >
          Send
        </GlassActionButton>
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
    </div>
  );
}
