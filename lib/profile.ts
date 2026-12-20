import * as prismic from "@prismicio/client";
import { cacheLife, cacheTag } from "next/cache";

export const SOCIAL_PLATFORMS = [
  "twitter",
  "twitch",
  "github",
  "facebook",
  "instagram",
  "youtube",
  "linkedin",
  "whatsapp",
  "tiktok",
] as const;

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export type Profile = {
  avatar: { url: string; alt: string };
  links: { label: string; url: string }[];
  socials: { platform: SocialPlatform; url: string }[];
};

export const PROFILE_TAG = "prismic-profile";

/** Conteúdo exibido enquanto o Prismic não estiver configurado. */
const fallbackProfile: Profile = {
  avatar: { url: "/avatar.svg", alt: "Avatar" },
  links: [
    { label: "Meu portfólio", url: "https://github.com" },
    { label: "Meu blog", url: "https://github.com" },
    { label: "Meu canal no YouTube", url: "https://youtube.com" },
  ],
  socials: [
    { platform: "github", url: "https://github.com" },
    { platform: "linkedin", url: "https://linkedin.com" },
    { platform: "instagram", url: "https://instagram.com" },
    { platform: "twitter", url: "https://twitter.com" },
  ],
};

type ProfileData = {
  avatar?: { url?: string | null; alt?: string | null };
  links?: { label?: string | null; url?: prismic.LinkField }[];
  socials?: { platform?: string | null; url?: prismic.LinkField }[];
};

function isPlatform(value: unknown): value is SocialPlatform {
  return SOCIAL_PLATFORMS.includes(value as SocialPlatform);
}

export async function getProfile(): Promise<Profile> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PROFILE_TAG);

  const repository = process.env.PRISMIC_REPOSITORY_NAME;
  if (!repository) return fallbackProfile;

  try {
    const client = prismic.createClient(repository, {
      accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    });
    const doc = await client.getSingle("profile");
    const data = doc.data as ProfileData;

    return {
      avatar: {
        url: data.avatar?.url ?? fallbackProfile.avatar.url,
        alt: data.avatar?.alt ?? "Avatar",
      },
      links: (data.links ?? []).flatMap((item) => {
        const url = prismic.asLink(item.url);
        return item.label && url ? [{ label: item.label, url }] : [];
      }),
      socials: (data.socials ?? []).flatMap((item) => {
        const url = prismic.asLink(item.url);
        return isPlatform(item.platform) && url
          ? [{ platform: item.platform, url }]
          : [];
      }),
    };
  } catch (error) {
    console.error("Falha ao buscar conteúdo no Prismic", error);
    return fallbackProfile;
  }
}
