import { useCallback } from "react";
import { toast } from "@/components/liquid-glass/glass-toast";

/**
 * Dispatches iOS Liquid Glass toast notifications through the root <GlassToaster />.
 */
export function useAdminToast() {
  const showAdminToast = useCallback((title, detail = "", type = "success") => {
    const options = detail ? { description: detail } : undefined;
    switch (type) {
      case "error":
        toast.error(title, options);
        break;
      case "warning":
        toast.warning(title, options);
        break;
      case "info":
        toast.info(title, options);
        break;
      default:
        toast.success(title, options);
        break;
    }
  }, []);

  return {
    adminToast: null,
    setAdminToast: () => {},
    showAdminToast,
  };
}
