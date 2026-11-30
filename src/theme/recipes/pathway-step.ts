import { defineSlotRecipe } from "@chakra-ui/react";

/** Numbered steps: vertical on mobile, horizontal on desktop. */
export const pathwayStepRecipe = defineSlotRecipe({
  className: "nc-pathway",
  slots: ["root", "step", "number", "content", "title", "body", "meta"],
  base: {
    root: { listStyle: "none", m: "0", p: "0", display: "grid", gap: { base: "8", lg: "50px" } },
    step: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: { base: "auto 1fr", lg: "1fr" },
      gap: "14px",
      alignItems: "start",
      alignContent: "start",
      // desktop: content row fills the step so CTAs can sit on a shared baseline
      gridTemplateRows: { lg: "auto 1fr" },
    },
    // A small diamond, echoing the logo mark (the steps are a real sequence)
    number: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      w: "28px",
      h: "28px",
      m: "6px",
      borderRadius: "3px",
      transform: "rotate(45deg)",
      bg: "brand.solid",
      color: "brand.contrast",
      fontFamily: "heading",
      fontWeight: "600",
      fontSize: "0.875rem",
      position: "relative",
      zIndex: "1",
      "& > span": { transform: "rotate(-45deg)" },
      "li:last-child > &": { bg: "accent.highlight", color: "accent.contrast" },
    },
    content: {
      display: { base: "grid", lg: "flex" },
      flexDirection: "column",
      gap: "6px",
      alignContent: "start",
      alignSelf: { lg: "stretch" },
      // CTA: pushed to the bottom on desktop so links align across columns
      "& > div:last-child": { pt: "8px", mt: { lg: "auto" } },
    },
    title: { fontFamily: "heading", fontWeight: "600", fontSize: "1rem", lineHeight: "normal", color: "fg" },
    body: { fontFamily: "body", fontSize: "1rem", lineHeight: "1.5", color: "fg.muted" },
    meta: { textStyle: "small", color: "fg.muted", fontWeight: "600" },
  },
  variants: {
    columns: {
      "3": { root: { gridTemplateColumns: { base: "1fr", lg: "repeat(3, 300px)" } } },
      "4": { root: { gridTemplateColumns: { base: "1fr", lg: "repeat(4, 1fr)" } } },
      "5": { root: { gridTemplateColumns: { base: "1fr", lg: "repeat(5, 1fr)" } } },
    },
    connector: {
      true: {
        // Thin line joining each diamond to the next. The diamond box is 40px
        // (28px + 6px margin each side), so its centre is 20px in; the line
        // leaves a 4px breath either side and spans the gap between steps
        // (32px stacked on mobile, 50px across on desktop).
        step: {
          _after: {
            content: '""',
            position: "absolute",
            bg: "brand.muted",
            borderRadius: "full",
            left: { base: "19px", lg: "44px" },
            top: { base: "44px", lg: "19px" },
            width: { base: "2px", lg: "calc(100% + 50px - 48px)" },
            height: { base: "calc(100% + 32px - 48px)", lg: "2px" },
          },
          _last: { _after: { display: "none" } },
        },
      },
      false: {},
    },
  },
  defaultVariants: { columns: "3", connector: false },
});
