import { motion } from "framer-motion";
import {
  TextalignLeft,
  TextalignCenter,
  TextalignRight,
  GalleryAdd,
  CloseCircle,
} from "iconsax-react";
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem } from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { PRESETS, FONT_OPTIONS, ASPECT_RATIOS } from "./studioConstants";

export default function StyleControls({
  activeToolTab,
  style,
  setField,
  applyPreset,
  handleBgImageUpload,
  removeBgImage,
}) {
  if (activeToolTab === "theme") {
    return (
      <motion.div
        key="tab-theme"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.15 }}
        className="space-y-4"
      >
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[color:var(--app-muted)] mb-2">
            Theme Presets
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {PRESETS.map((p) => {
              const isActive = (style.preset || "classic") === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className={`p-2 rounded-2xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? `bg-gradient-to-br ${p.badge} ring-2 ring-cyan-400 font-bold scale-[1.02] shadow-sm`
                      : "bg-black/20 border-white/5 hover:border-white/20 text-slate-300"
                  }`}
                >
                  <span className="text-base">{p.icon}</span>
                  <span className="text-xs font-semibold truncate">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-white/5">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[color:var(--app-muted)] mb-2">
            Custom Color Palette
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { label: "Background", field: "bgColor" },
              { label: "Accent", field: "accentColor" },
              { label: "Text", field: "textColor" },
              { label: "Frame", field: "frameColor" },
            ].map((item) => (
              <label
                key={item.field}
                className="flex items-center gap-2 p-2 rounded-xl bg-black/20 border border-white/5 hover:border-white/20 cursor-pointer transition-all"
              >
                <input
                  type="color"
                  value={style[item.field] || "#ffffff"}
                  onChange={(e) => setField(item.field, e.target.value)}
                  className="w-6 h-6 rounded-lg border-0 bg-transparent cursor-pointer overflow-hidden p-0"
                />
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">
                    {item.label}
                  </span>
                  <span className="block text-[10px] font-mono text-slate-200 truncate">
                    {style[item.field]}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  if (activeToolTab === "type") {
    return (
      <motion.div
        key="tab-type"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.15 }}
        className="space-y-4"
      >
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[color:var(--app-muted)] mb-2">
            Font Family
          </span>
          <div className="grid grid-cols-3 gap-2">
            {FONT_OPTIONS.map((font) => {
              const isActive = style.fontFamily === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => setField("fontFamily", font.id)}
                  style={{ fontFamily: font.id }}
                  className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer ${
                    isActive
                      ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/50 ring-1 ring-cyan-400 font-bold"
                      : "bg-black/20 border-white/5 hover:border-white/20 text-slate-300"
                  }`}
                >
                  <span className="text-sm block">{font.label}</span>
                  <span className="text-[10px] opacity-60 block mt-0.5 font-sans">
                    {font.sample}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Text Alignment GlassButtonGroup */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--app-muted)]">
            Text Alignment
          </span>
          <GlassButtonGroup aria-label="Text alignment" size="md">
            {[
              { value: "left", label: "Align left", icon: <TextalignLeft /> },
              { value: "center", label: "Align center", icon: <TextalignCenter /> },
              { value: "right", label: "Align right", icon: <TextalignRight /> },
            ].map((opt) => {
              const isSelected = (style.align || "center") === opt.value;
              return (
                <GlassButtonGroupItem
                  key={opt.value}
                  aria-label={opt.label}
                  aria-pressed={isSelected}
                  onClick={() => setField("align", opt.value)}
                  className={isSelected ? "text-cyan-500 font-bold" : ""}
                >
                  {opt.icon}
                </GlassButtonGroupItem>
              );
            })}
          </GlassButtonGroup>
        </div>

        {/* Font Size Liquid Glass RangeSliders */}
        <div className="grid sm:grid-cols-2 gap-4 pt-2">
          <RangeSlider
            label="Question Size"
            min={28}
            max={56}
            value={style.questionFontSize || 36}
            onChange={(val) => setField("questionFontSize", val)}
            color="#06b6d4"
            size="sm"
          />
          <RangeSlider
            label="Answer Size"
            min={36}
            max={88}
            value={style.answerFontSize || 54}
            onChange={(val) => setField("answerFontSize", val)}
            color="#06b6d4"
            size="sm"
          />
        </div>
      </motion.div>
    );
  }

  if (activeToolTab === "canvas") {
    return (
      <motion.div
        key="tab-canvas"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.15 }}
        className="space-y-4"
      >
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[color:var(--app-muted)] mb-2">
            Card Format
          </span>
          <div className="grid grid-cols-3 gap-2">
            {ASPECT_RATIOS.map((item) => {
              const isSelected = (style.aspectRatio || "9:16") === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setField("aspectRatio", item.value)}
                  className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    isSelected
                      ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/50 ring-1 ring-cyan-400 font-bold"
                      : "bg-black/20 border-white/5 hover:border-white/20 text-slate-300"
                  }`}
                >
                  <span className="text-xs font-semibold block">{item.label}</span>
                  <span className="text-[10px] text-slate-400 block">{item.ratio}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Frame Border & Corner Radius RangeSliders */}
        <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
          <RangeSlider
            label="Frame Border"
            min={0}
            max={24}
            value={style.frameWidth ?? 0}
            onChange={(val) => setField("frameWidth", val)}
            color="#06b6d4"
            size="sm"
          />
          <RangeSlider
            label="Corner Radius"
            min={0}
            max={64}
            value={style.frameRadius ?? 0}
            onChange={(val) => setField("frameRadius", val)}
            color="#06b6d4"
            size="sm"
          />
        </div>

        {/* Background Image Upload & QR Switch */}
        <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GlassButton asChild size="md" icon={<GalleryAdd />} iconPosition="start">
              <label className="cursor-pointer">
                <span>{style.bgImageUrl ? "Replace Photo" : "Upload Photo"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBgImageUpload}
                  className="hidden"
                />
              </label>
            </GlassButton>
            {style.bgImageUrl && (
              <GlassButton
                type="button"
                size="md"
                material="tinted"
                onClick={removeBgImage}
                aria-label="Remove custom background"
                className="w-10 !px-0 bg-rose-500 text-white"
              >
                <CloseCircle />
              </GlassButton>
            )}
          </div>

          <Switch
            label="QR Code"
            checked={Boolean(style.showQRCode)}
            onChange={(checked) => setField("showQRCode", checked)}
            color="#06b6d4"
            size="sm"
          />
        </div>
      </motion.div>
    );
  }

  return null;
}
