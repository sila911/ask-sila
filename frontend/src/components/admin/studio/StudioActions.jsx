import {
  Flash,
  Copy,
  DocumentDownload,
  Instagram,
  Facebook,
  Share,
} from "iconsax-react";
import {
  GlassActionButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@/components/liquid-glass";

export default function StudioActions({
  generateImage,
  saveDesign,
  copyImage,
  downloadImage,
  openPlatform,
  message,
}) {
  return (
    <div className="w-full max-w-[360px] space-y-3">
      {/* Uniform 40px (md) Liquid Glass Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <GlassButtonGroup aria-label="Story card actions" size="md">
          <GlassButtonGroupItem aria-label="Render story card" onClick={generateImage}>
            <Flash variant="Bold" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem aria-label="Copy story image" onClick={copyImage}>
            <Copy variant="Bold" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem aria-label="Export story image" onClick={downloadImage}>
            <DocumentDownload variant="Bold" />
          </GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem
            aria-label="Open Instagram"
            onClick={() => openPlatform("instagram")}
          >
            <Instagram variant="Bold" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem
            aria-label="Open Facebook"
            onClick={() => openPlatform("facebook")}
          >
            <Facebook variant="Bold" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>

        <GlassActionButton
          size="md"
          material="tinted"
          className="bg-emerald-600 text-white"
          pendingLabel="Saving"
          successLabel="Saved"
          errorLabel="Save"
          resetAfter={2200}
          onAction={saveDesign}
        >
          Save
        </GlassActionButton>
      </div>

      {message && (
        <div className="w-full p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-start gap-2">
          <Share className="mt-0.5 shrink-0 text-cyan-500" size={13} />
          <p className="text-[11px] text-cyan-600 dark:text-cyan-300 leading-snug font-medium">
            {message}
          </p>
        </div>
      )}
    </div>
  );
}
