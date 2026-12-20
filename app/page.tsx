import Image from "next/image";
import { Suspense } from "react";
import { SocialLink } from "@/components/social-icon";
import { ThemeSwitch } from "@/components/theme-switch";
import { getProfile } from "@/lib/profile";

async function Profile() {
  const { avatar, links, socials } = await getProfile();

  return (
    <>
      <div className="rounded-full bg-gradient-to-br from-[#a855f7] to-[#22d3ee] p-[3px]">
        <Image
          src={avatar.url}
          alt={avatar.alt}
          width={112}
          height={112}
          priority
          className="size-28 rounded-full border-2 border-background object-cover"
        />
      </div>

      <nav aria-label="Links" className="flex w-full flex-col gap-4">
        {links.map((link) => (
          <a
            key={`${link.label}-${link.url}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center rounded-lg border border-transparent bg-surface px-4 text-base font-medium leading-6 outline-none transition-colors hover:border-stroke hover:bg-surface-hover focus-visible:border-stroke active:border-stroke"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <ul className="flex flex-wrap justify-center gap-4">
        {socials.map((social) => (
          <li key={`${social.platform}-${social.url}`}>
            <SocialLink {...social} />
          </li>
        ))}
      </ul>
    </>
  );
}

function ProfileSkeleton() {
  return (
    <div role="status" aria-label="Carregando" className="flex w-full animate-pulse flex-col items-center gap-8">
      <div className="size-28 rounded-full bg-surface" />
      <div className="h-12 w-full rounded-lg bg-surface" />
      <div className="h-12 w-full rounded-lg bg-surface" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center gap-8 px-6 py-12 text-base leading-6">
      <div className="flex w-full justify-end">
        <ThemeSwitch />
      </div>
      <Suspense fallback={<ProfileSkeleton />}>
        <Profile />
      </Suspense>
    </main>
  );
}
