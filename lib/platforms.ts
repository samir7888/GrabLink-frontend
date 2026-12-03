export type Platform = { slug: string; name: string; hosts: string[]; what: string };

export const PLATFORMS: Platform[] = [
  { slug: "youtube-downloader", name: "YouTube", hosts: ["youtube.com", "youtu.be"], what: "videos, Shorts and music uploads" },
  { slug: "reddit-video-downloader", name: "Reddit", hosts: ["reddit.com", "redd.it"], what: "video posts, with sound included" },
  { slug: "tiktok-downloader", name: "TikTok", hosts: ["tiktok.com"], what: "TikTok videos" },
  { slug: "instagram-downloader", name: "Instagram", hosts: ["instagram.com"], what: "Reels and public video posts" },
  { slug: "facebook-video-downloader", name: "Facebook", hosts: ["facebook.com", "fb.watch"], what: "public videos and Reels" },
  { slug: "twitter-video-downloader", name: "X (Twitter)", hosts: ["x.com", "twitter.com", "t.co"], what: "videos and GIFs from posts" },
  { slug: "vimeo-downloader", name: "Vimeo", hosts: ["vimeo.com"], what: "public Vimeo videos" },
  { slug: "pinterest-video-downloader", name: "Pinterest", hosts: ["pinterest.com", "pin.it"], what: "video Pins" },
  { slug: "twitch-clip-downloader", name: "Twitch", hosts: ["twitch.tv"], what: "clips and highlights" },
  { slug: "soundcloud-downloader", name: "SoundCloud", hosts: ["soundcloud.com"], what: "public tracks as audio" },
  { slug: "dailymotion-downloader", name: "Dailymotion", hosts: ["dailymotion.com", "dai.ly"], what: "Dailymotion videos" },
  { slug: "linkedin-video-downloader", name: "LinkedIn", hosts: ["linkedin.com"], what: "public video posts" },
  { slug: "snapchat-downloader", name: "Snapchat", hosts: ["snapchat.com"], what: "public Spotlight videos" },
  { slug: "tumblr-video-downloader", name: "Tumblr", hosts: ["tumblr.com"], what: "video posts" },
];

export function detect(url: string): Platform | null {
  try {
    const h = new URL(url.trim()).hostname.replace(/^(www|m|mobile|old|vm|vt)\./, "");
    return PLATFORMS.find((p) => p.hosts.some((d) => h === d || h.endsWith("." + d))) ?? null;
  } catch {
    return null;
  }
}

export function faqs(name?: string) {
  const n = name ?? "social media";
  return [
    { q: `How do I download a ${n} video?`, a: `Copy the link of the ${n} post, paste it into the box above, and press Check link. Pick a quality such as 1080p, 720p or audio only, then press Download. The file saves to your device.` },
    { q: `Is this ${n} downloader free?`, a: "Yes. It is free, with no sign-up, no login and no app to install." },
    { q: "Do you store my videos?", a: "No. Files are streamed straight from the source to your browser while you download. Nothing is saved on our servers." },
    { q: "Which formats and qualities can I get?", a: "Videos download as MP4 in the qualities the original offers. Audio downloads as MP3. Available options depend on the original upload." },
    { q: `Why can't I download some ${n} links?`, a: "Private posts, content behind a login, deleted posts and some protected media can't be downloaded. Check that the post is public and the link is complete." },
    { q: "Is it legal to download videos?", a: "Only download content you own, that is in the public domain, or that you have permission to save. You are responsible for following the platform's terms and copyright law. See our legal page." },
  ];
}
