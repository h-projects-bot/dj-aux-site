import Image from "next/image";

const YT_HANDLE = "djaux4235";
const YT_PROFILE = `https://www.youtube.com/@${YT_HANDLE}`;
const FALLBACK_FEED = `https://www.youtube.com/feeds/videos.xml?user=${YT_HANDLE}`;

const decodeEntities = (value: string) =>
  value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", "\"")
    .replaceAll("&apos;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");

const pick = (source: string, pattern: RegExp) => {
  const match = source.match(pattern);
  return match?.[1] ?? "";
};

const parseFeed = (xml: string) => {
  const entries = xml.split("<entry>").slice(1);
  return entries.map((entry) => {
    const title = decodeEntities(pick(entry, /<title>([\s\S]*?)<\/title>/));
    const link = pick(entry, /<link rel=\"alternate\" href=\"(.*?)\"/);
    const videoId = pick(entry, /<yt:videoId>(.*?)<\/yt:videoId>/);
    const thumb = pick(entry, /<media:thumbnail url=\"(.*?)\"/);
    const published = pick(entry, /<published>(.*?)<\/published>/);

    return {
      title,
      link,
      videoId,
      thumb,
      published
    };
  });
};

const resolveChannelId = async () => {
  const res = await fetch(YT_PROFILE, {
    headers: { "user-agent": "Mozilla/5.0" },
    next: { revalidate: 86400 }
  });
  if (!res.ok) return null;
  const html = await res.text();
  const channelId = html.match(/\"channelId\":\"(UC[\w-]+)\"/)?.[1];
  const externalId = html.match(/\"externalId\":\"(UC[\w-]+)\"/)?.[1];
  return channelId ?? externalId ?? null;
};

const fetchRecentVideos = async () => {
  let feedUrl = FALLBACK_FEED;

  try {
    const channelId = await resolveChannelId();
    if (channelId) {
      feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    }

    const feedRes = await fetch(feedUrl, { next: { revalidate: 1800 } });
    if (!feedRes.ok) throw new Error("Feed fetch failed");
    const xml = await feedRes.text();
    return parseFeed(xml).slice(0, 6);
  } catch (error) {
    return [] as ReturnType<typeof parseFeed>;
  }
};

const formatDate = (value: string) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  }).format(new Date(value));
};

export const revalidate = 1800;

export default async function Home() {
  const videos = await fetchRecentVideos();

  return (
    <main className="relative z-10">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-20 pt-16 sm:px-10">
        <section className="relative grid gap-8">
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-sage/80">
            <span className="h-px w-10 bg-sage/60" />
            Signal Boost
          </div>
          <div className="space-y-6">
            <h1 className="glitch text-4xl font-semibold tracking-tight text-white sm:text-6xl" data-text="DJ AUX">
              DJ AUX
            </h1>
            <p className="typewriter max-w-xl text-sm text-slate-300 sm:text-base">
              Tech-forward mixes, live edits, and underground energy transmitted straight from the grid.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={YT_PROFILE}
              className="glow-button"
              target="_blank"
              rel="noreferrer"
            >
              Watch on YouTube
            </a>
            <a href="#videos" className="ghost-button">
              Recent uploads
            </a>
          </div>
          <div className="hero-radiance" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="palm-frond" aria-hidden="true" />
        </section>

        <section id="videos" className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-wide text-white">Recent Videos</h2>
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Latest 6 drops</span>
          </div>
          {videos.length === 0 ? (
            <div className="glow-card flex flex-col items-start gap-3 p-6 text-sm text-slate-300">
              <p>Feed offline. Tap through to YouTube for the latest DJ Aux uploads.</p>
              <a
                href={YT_PROFILE}
                className="ghost-button"
                target="_blank"
                rel="noreferrer"
              >
                Open channel
              </a>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {videos.map((video) => (
                <a
                  key={video.videoId || video.link}
                  href={video.link || `${YT_PROFILE}/videos`}
                  target="_blank"
                  rel="noreferrer"
                  className="glow-card group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={video.thumb || `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                      alt={video.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-4">
                    <p className="text-sm font-semibold text-white">{video.title}</p>
                    <div className="mt-auto flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                      <span>DJ Aux</span>
                      <span>{formatDate(video.published)}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        <section id="about" className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">About DJ Aux</h2>
            <p className="text-sm text-slate-300">
              DJ Aux blends futuristic club pressure with clean precision. Expect analog grit, laser-sharp
              transitions, and sets engineered for late-night systems. Everything here is optimized for
              momentum: no filler, all signal.
            </p>
            <p className="text-sm text-slate-300">
              Bookings, collaborations, and remix requests are routed through the channel. New mixes and
              visuals drop weekly—stay connected for the next transmission.
            </p>
          </div>
          <div className="glow-card flex flex-col gap-4 p-6 text-sm text-slate-300">
            <span className="text-xs uppercase tracking-[0.2em] text-sage/70">Live Status</span>
            <p className="text-lg text-white">Broadcasting from the AUX grid.</p>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-slate-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-glow" />
              Online
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-xs uppercase tracking-[0.2em] text-slate-400 sm:flex-row sm:px-10">
          <span>© 2026 DJ Aux</span>
          <div className="flex flex-wrap items-center gap-6">
            <a href={YT_PROFILE} className="hover:text-white" target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a
              href={`${YT_PROFILE}?sub_confirmation=1`}
              className="hover:text-white"
              target="_blank"
              rel="noreferrer"
            >
              Subscribe
            </a>
            <a href={`${YT_PROFILE}/community`} className="hover:text-white" target="_blank" rel="noreferrer">
              Community
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
