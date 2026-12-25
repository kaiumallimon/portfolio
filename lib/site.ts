export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kaiumallimon.vercel.app").replace(
    /\/$/,
    "",
  );

export const SITE_TITLE = "Kaium Al Limon — Product Engineer";
export const SITE_DESCRIPTION =
  "Product engineer in Dhaka, Bangladesh. I own the product from first sketch to final release — Flutter apps, Next.js platforms, and the backends behind them. CSE graduate of United International University.";
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 2400,
  height: 1260,
  alt: "Kaium Al Limon — Product Engineer",
  type: "image/png",
} as const;
