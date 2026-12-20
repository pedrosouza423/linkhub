import type { Profile } from "./profile";

/** Conteúdo de exemplo, usado enquanto o Prismic não estiver configurado. */
export const mockProfile: Profile = {
  avatar: { url: "/avatar.svg", alt: "Foto de perfil" },
  links: [
    { label: "Meu portfólio", url: "https://github.com" },
    { label: "Meu blog", url: "https://dev.to" },
    { label: "Meu canal no YouTube", url: "https://youtube.com" },
    { label: "Meu currículo", url: "https://linkedin.com" },
    { label: "Fale comigo no WhatsApp", url: "https://wa.me/5511999999999" },
  ],
  socials: [
    { platform: "twitter", url: "https://twitter.com" },
    { platform: "twitch", url: "https://twitch.tv" },
    { platform: "github", url: "https://github.com" },
    { platform: "facebook", url: "https://facebook.com" },
    { platform: "instagram", url: "https://instagram.com" },
    { platform: "youtube", url: "https://youtube.com" },
    { platform: "linkedin", url: "https://linkedin.com" },
    { platform: "whatsapp", url: "https://wa.me/5511999999999" },
    { platform: "tiktok", url: "https://tiktok.com" },
  ],
};
