export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sangathe.com";

/** Staging and demo builds stay hidden from search engines; set SITE_INDEXING=on for the live site. */
export const indexingEnabled = process.env.SITE_INDEXING === "on";

/** Facebook page shown in the homepage widget. */
export const facebookPage = { url: "https://www.facebook.com/profile.php?id=61597134511705", name: "Sangathe" };

export const contact = { email: "sangathe1@gmail.com", phone: "021 224 6126", phoneHref: "tel:+94212246126" };

/** WhatsApp channel link; the invitation under the newsletter form stays hidden until there is one. */
export const whatsappChannel: string | undefined = undefined;

/** WhatsApp and Telegram are share targets only; Sangathe has profiles on the other networks. */
export type SocialId = "facebook" | "instagram" | "x" | "youtube" | "tiktok" | "whatsapp" | "telegram";

export const socialLinks: { id: SocialId; label: string; href: string }[] = [
  { id: "facebook", label: "Facebook", href: facebookPage.url },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/sangathe1/" },
  { id: "x", label: "X", href: "https://x.com/sangathe1" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@Sangathe-9029" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@sangathenews" },
];

/** Icon box size per network, taken from the approved design. */
export const iconSize: Record<SocialId, { header: number; footer: number; share: number }> = {
  facebook: { header: 22, footer: 20, share: 22 },
  instagram: { header: 21, footer: 19, share: 20 },
  x: { header: 20, footer: 18, share: 18 },
  tiktok: { header: 20, footer: 18, share: 18 },
  youtube: { header: 24, footer: 22, share: 22 },
  whatsapp: { header: 22, footer: 20, share: 20 },
  telegram: { header: 22, footer: 20, share: 22 },
};
