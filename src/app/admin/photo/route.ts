import { loggedIn } from "@/lib/admin/session";
import { store } from "@/lib/content/store";

const MOST = 4 * 1024 * 1024;
const no = (status: number) => new Response(null, { status });

/** Keeps a photo and answers with its address. The browser has made it small, and a JPEG, by the time it gets here. */
export async function POST(request: Request) {
  if (!(await loggedIn())) return no(401);
  /* Only from the admin's own pages. */
  const from = request.headers.get("origin");
  const here = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!from || !URL.canParse(from) || new URL(from).host !== here) return no(403);
  if (Number(request.headers.get("content-length")) > MOST) return no(413);
  const jpeg = new Uint8Array(await request.arrayBuffer());
  if (jpeg.length > MOST) return no(413);
  if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8 || jpeg[2] !== 0xff) return no(415);
  try {
    return Response.json({ src: await store.savePhoto(jpeg) });
  } catch (error) {
    console.error("The admin could not keep a photo:", error);
    return no(502);
  }
}

/** A photo that is kept at Sanity, handed on from here: a browser may only cut up what comes from the same place as the page. */
export async function GET(request: Request) {
  if (!(await loggedIn())) return no(401);
  const src = new URL(request.url).searchParams.get("src") ?? "";
  const at = URL.canParse(src) ? new URL(src) : null;
  if (at?.origin !== "https://cdn.sanity.io" || !at.pathname.startsWith(`/images/${process.env.SANITY_PROJECT_ID}/`)) return no(404);
  const photo = await fetch(at, { cache: "no-store" });
  if (!photo.ok || !photo.body) return no(502);
  /* Ours are all JPEGs, and it is said to be one whatever it is: a drawing with a script in it must never run from our own address. */
  return new Response(photo.body, { headers: { "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=3600" } });
}
