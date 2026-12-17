import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the custom theme names, so `text-timer` is a size (not a color) and `shadow-hard`
// is a shadow. Without this it would drop `text-ink` when both are present.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["timer"],
      shadow: ["hard"],
    },
  },
});

/** Join class names and let later Tailwind classes win over earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
