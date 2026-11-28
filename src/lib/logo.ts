export interface BrandLogoSpec {
  src: string;
  width: number;
  height: number;
}

/**
 * Returns the localized WebP logo asset path and intrinsic dimensions for navbar and footer rendering.
 */
export function getBrandLogo(
  locale: string,
  mode: "light" | "dark",
): BrandLogoSpec {
  const width = locale === "ar" ? 542 : locale === "ku" ? 455 : 526;
  const suffix = locale === "ar" ? "-ar" : locale === "ku" ? "-ku" : "";
  return {
    src: `/logo/${mode}-mode${suffix}.webp`,
    width,
    height: 160,
  };
}
