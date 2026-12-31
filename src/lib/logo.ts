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
  const isKurdishLogo = locale === "ar" || locale === "ku";
  const width = isKurdishLogo ? 455 : 526;
  const suffix = isKurdishLogo ? "-ku" : "";
  return {
    src: `/logo/${mode}-mode${suffix}.webp`,
    width,
    height: 160,
  };
}
