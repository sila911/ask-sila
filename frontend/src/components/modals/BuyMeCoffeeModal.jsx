import { Coffee } from "iconsax-react";
import { GlassButton } from "@/components/liquid-glass";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import qrCode from "../../assets/qr-code.jpg";

export default function BuyMeCoffeeModal({ isOpen, onClose }) {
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
            <Coffee
              size={26}
              variant="Bold"
              className="text-emerald-500 dark:text-emerald-400 shrink-0"
            />
            <GlassDialogTitle className="truncate">
              Buy Me a Coffee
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
          Scan the QR code or pick a payment app below. Your support means the world!
        </GlassDialogDescription>

        <div className="flex flex-col items-center gap-4 my-1 pb-1">
          <div className="bg-white border border-black/10 rounded-2xl overflow-hidden shadow-sm">
            <img
              src={qrCode}
              alt="KHQR Code"
              className="w-48 h-60 object-cover block"
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/200?text=QR+Code";
                e.currentTarget.onerror = null;
              }}
            />
          </div>

          <div className="flex w-full items-center gap-2">
            <GlassButton
              asChild
              size="md"
              material="tinted"
              className="flex-1 bg-[#005aab] text-white"
            >
              <a
                href="https://acledabank.com.kh/acleda?payment_data=qWY5B2SAUfIhLblxzOtfu45tm4QZydtR8ste17vNItjT3Chxy1uq2e1VifDvybGWoX8Md+nprYtJNaV2/goNF2hYO52Bv9AprFiSGN6OqxO2yg4RP2jReNqNssWZ+QE7O65BbuNH2o6b8t3mBcqXBjIaqihYWpVThtY8hw/mDS1tNqRWNqDUhPee+iISOuavOO6/wAZ16a/Gdnh+ovIdCw==&key=khqr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <img
                  src="https://www.acledabank.com.kh/kh/assets/download_material/download-logo-icon.png"
                  alt=""
                  className="w-5 h-5 object-contain"
                />
                <span>Acleda</span>
              </a>
            </GlassButton>

            <GlassButton
              asChild
              size="md"
              material="tinted"
              className="flex-1 bg-amber-500 text-slate-950"
            >
              <a
                href="https://pay.ababank.com/oRF8/37utlwxa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <img
                  src="https://informal.digitaleconomy.gov.kh/images/ministry-icon/aba_round.png"
                  alt=""
                  className="w-5 h-5 object-contain"
                />
                <span>ABA</span>
              </a>
            </GlassButton>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
