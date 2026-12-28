import React, { useState } from "react";
import { RealStoriesSection } from "./RealStoriesSection";
import FaqSection from "./FaqSection";

type BlogPost = {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
};

type OfferIconKey = "profile" | "qr" | "call" | "sms" | "gps" | "audio" | "lang";

const WHAT_WE_OFFER: Array<{
  icon: OfferIconKey;
  title: string;
  copy: string;
}> = [
  { icon: "profile", title: "Emergency Health Profile", copy: "Blood group, allergies, medications, and key details in one view." },
  { icon: "qr", title: "QR & HayaVox ID Lookup", copy: "Scan a band, card, or keychain—or enter an ID—for instant access." },
  { icon: "call", title: "One-Tap 108 / 102 Call", copy: "Direct ambulance calling built right into the emergency view." },
  { icon: "sms", title: "WhatsApp & SMS Nominee Alerts", copy: "Notify saved family contacts with one tap." },
  { icon: "gps", title: "GPS Coordinates", copy: "Attach your location coordinates to nominee alerts." },
  { icon: "audio", title: "ER Triage Note + Listen Aloud", copy: "Browser text-to-speech readout so responders can hear key info." },
  { icon: "lang", title: "4-Language Switcher", copy: "Instant toggle between English, Hindi, Urdu, and Malayalam." },
];

const OfferSignIcon: React.FC<{ kind: OfferIconKey }> = ({ kind }) => {
  switch (kind) {
    case "profile":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 19.5c1.6-3 4.2-4.5 7-4.5s5.4 1.5 7 4.5" strokeLinecap="round" />
        </svg>
      );
    case "qr":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <path d="M4 9V5h4M16 5h4v4M4 15v4h4M20 15v4h-4" strokeLinecap="round" />
          <rect x="8.5" y="8.5" width="7" height="7" rx="1" />
        </svg>
      );
    case "call":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-rose-400" fill="none" strokeWidth="2">
          <path
            d="M6.6 4.5h2.4l1.2 3.4-1.5 1.5a12.5 12.5 0 0 0 5.9 5.9l1.5-1.5 3.4 1.2v2.4a1.8 1.8 0 0 1-1.9 1.8A15.4 15.4 0 0 1 4.8 6.4a1.8 1.8 0 0 1 1.8-1.9Z"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "sms":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9.5L5 20.5V17A2.5 2.5 0 0 1 4 14.5v-8Z" strokeLinejoin="round" />
          <path d="M8 9.5h8M8 13h5" strokeLinecap="round" />
        </svg>
      );
    case "gps":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <path d="M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11Z" strokeLinejoin="round" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "audio":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <path d="M5 10h3l4-4v12l-4-4H5v-4Z" strokeLinejoin="round" />
          <path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.8 7a7 7 0 0 1 0 10" strokeLinecap="round" />
        </svg>
      );
    case "lang":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.8 12h16.4M12 3.5c2.4 2.5 3.7 5.4 3.7 8.5s-1.3 6-3.7 8.5M12 3.5c-2.4 2.5-3.7 5.4-3.7 8.5s1.3 6 3.7 8.5" />
        </svg>
      );
  }
};

type StepIconKey = "register" | "kit" | "wear";

const HOW_IT_WORKS: Array<{
  step: string;
  icon: StepIconKey;
  title: string;
  copy: string;
}> = [
  {
    step: "STEP 1",
    icon: "register",
    title: "Register on the website",
    copy: "Create your HayaVox ID profile with blood group, allergies, medications, and emergency contacts.",
  },
  {
    step: "STEP 2",
    icon: "kit",
    title: "Get your kit or watch tag",
    copy: "Choose a HayaVox ID card, band, keychain, or watch tag linked to your profile.",
  },
  {
    step: "STEP 3",
    icon: "wear",
    title: "Wear it every day",
    copy: "Carry it with you—so your ID can speak when you can't speak.",
  },
];

const StepSignIcon: React.FC<{ kind: StepIconKey }> = ({ kind }) => {
  switch (kind) {
    case "register":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
          <path d="M8 8.5h8M8 12.5h8M8 16.5h4.5" strokeLinecap="round" />
        </svg>
      );
    case "kit":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-cyan-300" fill="none" strokeWidth="2">
          <rect x="3.5" y="7" width="17" height="11" rx="2" />
          <path d="M7.5 11h4M7.5 14h2.5M15.5 10.5h2v4h-2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "wear":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-rose-400" fill="none" strokeWidth="2">
          <path d="M12 3.5a7.5 7.5 0 0 1 7.5 7.5c0 4.8-3.8 8-7.5 9.5-3.7-1.5-7.5-4.7-7.5-9.5A7.5 7.5 0 0 1 12 3.5Z" strokeLinejoin="round" />
          <path d="M9.5 11.2 11.2 13l3.6-3.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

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

  const [subscribing, setSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribeError("");
    setSubscribeStatus("");
    setSubscribing(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "subscribe",
          topic: "subscribe",
          email: trimmed,
          message: "Newsletter subscription request",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubscribeError(data?.error || "Could not subscribe right now.");
        return;
      }
      setSubscribed(true);
      setSubscribeStatus(
        data?.message || "Thanks for subscribing to HayaVox."
      );
      setEmail("");
    } catch {
      setSubscribeError("Network error while subscribing.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <>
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
              className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-slate-900">
                <OfferSignIcon kind={item.icon} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-300">{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div id="hayavox-how-it-works" className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wider text-cyan-300">HOW IT WORKS</p>
          <h2 className="text-2xl font-bold text-white">
            Three simple steps<span className="text-rose-500">.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold tracking-widest text-cyan-300">
                  {item.step}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/30 bg-slate-900">
                  <StepSignIcon kind={item.icon} />
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300">{item.copy}</p>
              </div>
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

      <div className="mx-auto max-w-6xl px-4 py-10"><RealStoriesSection /></div>
      <div className="mx-auto max-w-6xl px-4 py-10"><FaqSection /></div>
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
            <button
              type="submit"
              disabled={subscribing}
              className="rounded-full bg-rose-600 px-6 py-2.5 text-xs font-bold tracking-wider text-white hover:bg-rose-500 disabled:opacity-60"
            >
              {subscribing ? "SENDING..." : subscribed ? "SUBSCRIBED" : "SUBSCRIBE"}
            </button>
          </form>
          {subscribeError ? (
            <p className="text-xs text-rose-400">{subscribeError}</p>
          ) : subscribeStatus ? (
            <p className="text-xs text-cyan-300">{subscribeStatus}</p>
          ) : null}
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
    </>
  );
};
