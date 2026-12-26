import React, { useState } from "react";

type BlogPost = {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
};

const WHAT_WE_OFFER = [
  { badge: "ID", title: "Emergency Health Profile", copy: "Blood group, allergies, medications, and key details in one view." },
  { badge: "QR", title: "QR & HayaVox ID Lookup", copy: "Scan a band, card, or keychain—or enter an ID—for instant access." },
  { badge: "108", title: "One-Tap 108 / 102 Call", copy: "Direct ambulance calling built right into the emergency view." },
  { badge: "SMS", title: "WhatsApp & SMS Nominee Alerts", copy: "Notify saved family contacts with one tap." },
  { badge: "GPS", title: "GPS Coordinates", copy: "Attach your location coordinates to nominee alerts." },
  { badge: "AUDIO", title: "ER Triage Note + Listen Aloud", copy: "Browser text-to-speech readout so responders can hear key info." },
  { badge: "LANG", title: "4-Language Switcher", copy: "Instant toggle between English, Hindi, Urdu, and Malayalam." },
];

const STORY_CARDS = [
  {
    step: "01 — THE REALITY",
    headline: "You're unconscious. No one knows who you are.",
    copy: "A fall, crash, or cardiac event leaves bystanders guessing while your phone stays locked.",
    image: "/images/story-reality.jpg",
  },
  {
    step: "02 — THE GAP",
    headline: "The ambulance arrives. But they don't know your blood type.",
    copy: "Missed allergies, unknown medications, and lost wallets cost critical minutes.",
    image: "/images/story-gap.jpg",
  },
  {
    step: "03 — THE PROMISE",
    headline: "One Scan. Always ready. Zero effort.",
    copy: "Laser-engraved HayaVox ID bands, cards, and keychains surface your SwasthyaSaathi profile in seconds.",
    image: "/images/story-promise.jpg",
  },
];

const BLOG_POSTS: BlogPost[] = [
  {
    id: "family-hayavox-id",
    date: "27 Dec 2026",
    title: "Why Every Family Should Have a HayaVox ID",
    excerpt: "When a relative cannot speak after a fall or crash, a HayaVox ID band or card cuts guesswork.",
    image: "/images/blog-family-tag.jpg",
    body: [
      "Lock screens and crowded wallets slow down the first minutes of a medical emergency. A visible HayaVox ID Band or HayaVox ID Card gives bystanders and responders a starting point right away.",
      "Keep blood group, known drug allergies, and two reachable family numbers updated so your SwasthyaSaathi record matches what is on your wrist.",
    ],
  },
  {
    id: "laser-engraved-hayavox-id",
    date: "27 Dec 2026",
    title: "Laser-Engraved HayaVox ID in Emergencies",
    excerpt: "Hardware that needs no charging, paired with instant QR and HayaVox ID lookup.",
    image: "/images/blog-smart-id.jpg",
    body: [
      "Phones run out of battery and screens crack in accidents. Laser-engraved HayaVox ID cards, bands, and keychains stay legible through rain, heat, and daily wear.",
      "Scanning the code bridges physical hardware with your digital profile—without replacing emergency calling on 108 or 102.",
    ],
  },
  {
    id: "first-responder-checklist",
    date: "27 Dec 2026",
    title: "What Responders Check in the First Minute",
    excerpt: "Airway, allergies, and contacts come before everything else—keep those three sharp.",
    image: "/images/story-promise.jpg",
    body: [
      "In acute care, life-threatening allergies, active medications, and baseline conditions change early decisions before full lab work returns.",
      "Review your HayaVox ID profile after any prescription change or hospital visit so an outdated note never misleads a team.",
    ],
  },
];

export const HayaVoxSections: React.FC<{
  onOpenLookup?: () => void;
  onOpenAccount?: () => void;
}> = ({ onOpenLookup, onOpenAccount }) => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="mx-auto mt-12 max-w-5xl space-y-12 px-4 pb-24 text-slate-100">
      <div className="space-y-4">
        {STORY_CARDS.map((card) => (
          <article key={card.step} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            <img src={card.image} alt={card.headline} className="h-64 w-full object-cover sm:h-80" loading="lazy" />
            <div className="space-y-2 p-5">
              <span className="inline-block rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold tracking-wider text-cyan-300">
                {card.step}
              </span>
              <h3 className="text-xl font-bold text-white">{card.headline}</h3>
              <p className="text-sm text-slate-300">{card.copy}</p>
            </div>
          </article>
        ))}
      </div>

      {/* What We Offer */}
      <div id="hayavox-offer" className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wider text-cyan-300">WHAT WE OFFER</p>
          <h2 className="text-2xl font-bold text-white">
            What HayaVox ID gives you today<span className="text-rose-500">.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WHAT_WE_OFFER.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-4"
            >
              <span className="inline-block rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-bold tracking-wider text-cyan-300">
                {item.badge}
              </span>
              <h3 className="mt-2.5 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs text-slate-300">{item.copy}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="hayavox-blogs" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Blogs<span className="text-rose-500">.</span>
          </h2>
          <button type="button" onClick={() => setActivePost(BLOG_POSTS[0])} className="text-sm font-medium text-cyan-300 hover:underline">
            View All →
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="w-72 shrink-0 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
              <img src={post.image} alt={post.title} className="h-44 w-full object-cover" loading="lazy" />
              <div className="space-y-2 p-4">
                <p className="text-xs text-slate-400">{post.date}</p>
                <h3 className="line-clamp-2 text-base font-semibold text-white">{post.title}</h3>
                <p className="line-clamp-2 text-xs text-slate-300">{post.excerpt}</p>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="mt-2 inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                >
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <footer className="space-y-8 rounded-2xl border border-slate-800 bg-slate-950 p-6">
        <div className="space-y-2">
          <p className="text-sm text-slate-300">Stay updated with HayaVox ID emergency readiness releases.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-full border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
            />
            <button type="submit" className="rounded-full bg-rose-600 px-6 py-2.5 text-xs font-bold tracking-wider text-white hover:bg-rose-500">
              {subscribed ? "SUBSCRIBED" : "SUBSCRIBE"}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-6 border-t border-slate-800 pt-6 text-sm sm:grid-cols-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-slate-400">EXPLORE</p>
            <ul className="space-y-1.5 text-slate-200">
              <li><a href="#top" className="hover:text-cyan-300">Home</a></li>
              <li><a href="#hayavox-blogs" className="hover:text-cyan-300">Blogs</a></li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-slate-400">BRAND</p>
            <p className="text-xs text-slate-300">
              <strong>HayaVox ID</strong> — Your medical identity when your voice is absent.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-4 text-center text-xs text-slate-500">
          © 2026 HayaVox. All rights reserved.
        </div>
      </footer>

      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setActivePost(null)}>
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-950 p-5" onClick={(e) => e.stopPropagation()}>
            <img src={activePost.image} alt={activePost.title} className="mb-4 h-48 w-full rounded-xl object-cover" />
            <p className="text-xs text-slate-400">{activePost.date}</p>
            <h3 className="mt-1 text-xl font-bold text-white">{activePost.title}</h3>
            <div className="mt-3 space-y-3 text-sm text-slate-300">
              {activePost.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <button type="button" onClick={() => setActivePost(null)} className="mt-5 w-full rounded-xl bg-slate-800 py-2.5 text-sm font-medium text-white hover:bg-slate-700">
              Close
            </button>
          </div>
        </div>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-slate-800 bg-slate-950/95 py-2.5 text-xs text-slate-300 backdrop-blur md:hidden">
        <a href="#top" className="hover:text-white">Home</a>
        <button type="button" onClick={onOpenLookup} className="hover:text-white">Scan</button>
        <a href="#hayavox-blogs" className="hover:text-white">Blogs</a>
        <button type="button" onClick={onOpenAccount} className="hover:text-white">Account</button>
      </nav>
    </section>
  );
};
