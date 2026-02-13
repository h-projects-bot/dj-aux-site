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
        <section className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-primary/80">
              <span className="h-px w-12 bg-primary/40" />
              Signal in the Quiet
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold tracking-[0.16em] text-cream sm:text-6xl">DJ AUX</h1>
              <p className="max-w-xl text-sm text-cream/70 sm:text-base">
                Warm, precise mixes built for late-night rooms. A modern DJ studio with tea house calm.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={YT_PROFILE} className="zen-button" target="_blank" rel="noreferrer">
                Watch on YouTube
              </a>
              <a href="#videos" className="zen-button-secondary">
                Recent uploads
              </a>
            </div>
          </div>
          <div className="shoji-panel rounded-3xl p-6">
            <div className="space-y-5 rounded-2xl border border-primary/10 bg-background/70 p-6">
              <span className="text-xs uppercase tracking-[0.3em] text-primary/70">Now Spinning</span>
              <p className="text-lg text-cream">Broadcasting from the AUX studio.</p>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-cream/60">
                <span className="h-2 w-2 rounded-full bg-green" />
                Online
              </div>
              <div className="zen-divider" />
              <p className="text-xs uppercase tracking-[0.26em] text-cream/60">Minimal cuts, maximal warmth.</p>
            </div>
          </div>
        </section>

        <div className="zen-divider" aria-hidden="true" />

        <section id="videos" className="space-y-8 rounded-3xl bg-cream px-6 py-10 text-blue shadow-zen sm:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-[0.12em] text-blue">Recent Videos</h2>
              <div className="h-px w-16 bg-primary/50" />
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-red/70">Latest 6 drops</span>
          </div>
          {videos.length === 0 ? (
            <div className="flex flex-col items-start gap-3 rounded-2xl border border-blue/20 bg-cream/80 p-6 text-sm text-blue/80">
              <p>Feed offline. Tap through to YouTube for the latest DJ Aux uploads.</p>
              <a href={YT_PROFILE} className="zen-button-secondary" target="_blank" rel="noreferrer">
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
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-blue/20 bg-cream/90 shadow-lift transition hover:-translate-y-1"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={video.thumb || `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                      alt={video.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-4">
                    <p className="text-sm font-semibold text-blue">{video.title}</p>
                    <div className="mt-auto flex items-center justify-between text-xs uppercase tracking-[0.2em] text-blue/70">
                      <span>DJ Aux</span>
                      <span>{formatDate(video.published)}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        <section id="about" className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-[0.12em] text-cream">About DJ Aux</h2>
              <div className="h-px w-20 bg-primary/45" />
            </div>
            <p className="text-sm text-cream/70">
              DJ Aux blends modern club pressure with calm precision. Expect analog warmth, clean transitions,
              and sets engineered for late-night systems. Everything here is deliberate: no filler, all signal.
            </p>
            <p className="text-sm text-cream/70">
              Bookings, collaborations, and remix requests are routed through the channel. New mixes and
              visuals drop weekly. Stay connected for the next transmission.
            </p>
          </div>
          <div className="zen-card flex flex-col gap-4 p-6 text-sm text-cream/70">
            <span className="text-xs uppercase tracking-[0.3em] text-primary/70">Studio Notes</span>
            <p className="text-lg text-cream">Minimal house, warm breaks, and modern edits.</p>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-cream/60">
              <span className="h-px w-10 bg-primary/40" />
              Kyoto calm, club-ready
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-primary/20 bg-background/85">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-xs uppercase tracking-[0.25em] text-cream/60 sm:flex-row sm:px-10">
          <span>© 2026 DJ Aux</span>
          <div className="flex flex-wrap items-center gap-6">
            <a href={YT_PROFILE} className="transition hover:text-cream" target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a
              href={`${YT_PROFILE}?sub_confirmation=1`}
              className="transition hover:text-cream"
              target="_blank"
              rel="noreferrer"
            >
              Subscribe
            </a>
            <a
              href={`${YT_PROFILE}/community`}
              className="transition hover:text-cream"
              target="_blank"
              rel="noreferrer"
            >
              Community
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
