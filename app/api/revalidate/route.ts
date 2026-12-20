import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { PROFILE_TAG } from "@/lib/profile";

/** Webhook do Prismic: publique o conteúdo e o site é atualizado. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const secret = process.env.PRISMIC_WEBHOOK_SECRET;

  if (!secret || body?.secret !== secret) {
    return NextResponse.json({ revalidated: false }, { status: 401 });
  }

  revalidateTag(PROFILE_TAG, "max");
  return NextResponse.json({ revalidated: true });
}
