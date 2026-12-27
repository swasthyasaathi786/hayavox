"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface Story {
  id: string;
  quote: string;
  full_story: string;
  name: string;
  role: string | null;
}

export const RealStoriesSection: React.FC = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const touchStartX = React.useRef<number | null>(null);
  const [activeStory, setActiveStory] = useState<Story | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [storyText, setStoryText] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadApprovedStories = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("stories")
      .select("id, name, role, quote, full_story")
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    if (!error && data) {
      console.log("[RealStoriesSection] approved stories:", data); setStories(data as Story[]);
      setIndex(0);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadApprovedStories();
  }, []);

  const total = stories.length;
  const current = total > 0 ? stories[index % total] : null;

  const prev = () => {
    if (total > 1) setIndex((i) => (i - 1 + total) % total);
  };

  const next = () => {
    if (total > 1) setIndex((i) => (i + 1) % total);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFeedback(null);

    const cleanName = name.trim();
    const cleanStory = storyText.trim();

    if (!cleanName || cleanStory.length < 10) {
      setErrorMsg("Please enter your name and a short story (at least 10 characters).");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm permission before submitting.");
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("stories").insert({
      name: cleanName,
      role: role.trim(),
      quote: cleanStory.slice(0, 220),
      full_story: cleanStory,
      status: "pending",
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setName("");
    setRole("");
    setStoryText("");
    setConsent(false);
    setFeedback("Submitted for founder review. Approved stories appear here.");
  };

  return (
    <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">
            Real Stories
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Community Experiences with HayaVox
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setFeedback(null);
            setErrorMsg(null);
            setModalOpen(true);
          }}
          className="rounded-xl border border-rose-500/60 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-950/50"
        >
          Share Your Story
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-slate-400">Loading approved stories...</p>
      ) : !current ? (
        <p className="text-sm text-slate-400">
          No published stories yet. Use &ldquo;Share Your Story&rdquo; to submit one for review.
        </p>
      ) : (
        <div className="space-y-6 pt-2" onTouchStart={(e) => { touchStartX.current = e.touches[0]?.clientX ?? null; }} onTouchEnd={(e) => { if (touchStartX.current === null) return; const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current; touchStartX.current = null; if (dx < -40) next(); if (dx > 40) prev(); }}>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            &ldquo;{current.quote}&rdquo;{" "}
            <button
              type="button"
              onClick={() => setActiveStory({ ...current })}
              className="text-sm font-semibold text-rose-500 hover:text-rose-400"
            >
              Read more
            </button>
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div>
              <p className="text-base font-bold text-white">{current.name}</p>
              {current.role ? (
                <p className="text-xs text-slate-400">{current.role}</p>
              ) : null}
            </div>

            {total > 1 ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 mr-1">{stories.map((_, i) => (<button key={i} type="button" aria-label={`Go to story ${i + 1}`} onClick={() => setIndex(i)} className={`h-1.5 rounded-full transition-all ${i === (index % total) ? "w-4 bg-rose-500" : "w-1.5 bg-slate-600"}`} />))}</div><button
                  type="button"
                  onClick={prev}
                  aria-label="Previous story"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-200 hover:border-rose-500 hover:text-white"
                >←</button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next story"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-200 hover:border-rose-500 hover:text-white"
                >→</button>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {activeStory ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="w-full max-w-lg space-y-4 rounded-2xl border border-slate-700 bg-slate-950 p-6 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">{activeStory.name}</h3>
                {activeStory.role ? (
                  <p className="text-xs text-slate-400">{activeStory.role}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:text-white"
              >
                Close
              </button>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">
              &ldquo;{activeStory.full_story}&rdquo;
            </p>
          </div>
        </div>
      ) : null}

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-slate-700 bg-slate-950 p-6 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Share Your Story</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:text-white"
              >
                Close
              </button>
            </div>

            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-rose-500"
            />

            <input
              type="text"
              placeholder="Role or city (optional)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-rose-500"
            />

            <textarea
              rows={4}
              placeholder="Write your experience or review..."
              value={storyText}
              onChange={(e) => setStoryText(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-rose-500"
            />

            <label className="flex items-start gap-2.5 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5"
              />
              <span>I agree to founder review before publication on HayaVox.</span>
            </label>

            {errorMsg ? (
              <p className="text-xs text-rose-400">{errorMsg}</p>
            ) : null}
            {feedback ? (
              <p className="text-xs text-emerald-400">{feedback}</p>
            ) : null}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit for Review"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
};
