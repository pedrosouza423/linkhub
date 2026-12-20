import type { IconType } from "react-icons";
import {
  IoLogoFacebook,
  IoLogoGithub,
  IoLogoInstagram,
  IoLogoLinkedin,
  IoLogoTiktok,
  IoLogoTwitch,
  IoLogoTwitter,
  IoLogoWhatsapp,
  IoLogoYoutube,
} from "react-icons/io5";
import type { SocialPlatform } from "@/lib/profile";

const icons: Record<SocialPlatform, { Icon: IconType; label: string }> = {
  twitter: { Icon: IoLogoTwitter, label: "Twitter" },
  twitch: { Icon: IoLogoTwitch, label: "Twitch" },
  github: { Icon: IoLogoGithub, label: "GitHub" },
  facebook: { Icon: IoLogoFacebook, label: "Facebook" },
  instagram: { Icon: IoLogoInstagram, label: "Instagram" },
  youtube: { Icon: IoLogoYoutube, label: "YouTube" },
  linkedin: { Icon: IoLogoLinkedin, label: "LinkedIn" },
  whatsapp: { Icon: IoLogoWhatsapp, label: "WhatsApp" },
  tiktok: { Icon: IoLogoTiktok, label: "TikTok" },
};

export function SocialLink({ platform, url }: { platform: SocialPlatform; url: string }) {
  const { Icon, label } = icons[platform];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center rounded-full text-foreground outline-none transition-colors hover:bg-highlight focus-visible:bg-highlight active:bg-highlight"
    >
      <Icon size={20} />
    </a>
  );
}
