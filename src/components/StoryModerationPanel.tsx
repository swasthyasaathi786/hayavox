"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface StoryRow {
  id: string;
  name: string;
  role: string | null;
  full_story: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

export const StoryModerationPanel: React.FC = () => {
  const [stories, setStories] = useState<StoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadPending = async () => {
    setLoading(true);
    setErrorMsg(null);
    const { data, error } = await supabase
      .from("stories")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMsg(error.message);
    } else {
      setStories((data as StoryRow[]) ?? []);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadPending();
  }, []);

  const setStatus = async (id: string, status: "approved" | "rejected") => {
    setBusyId(id);
    setErrorMsg(null);
    const { error } = await supabase
      .from("stories")
      .update({ status })
      .eq("id", id);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setStories((prev) => prev.filter((s) => s.id !== id));
    }
    setBusyId(null);
  };

  const removeStory = async (id: string) => {
    setBusyId(id);
    setErrorMsg(null);
    const { error } = await supabase.from("stories").delete().eq("id", id);
    if (error) {
      setErrorMsg(error.message);
    } else {
      setStories((prev) => prev.filter((s) => s.id !== id));
    }
    setBusyId(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white">Pending Stories</h3>
        <button
          type="button"
          onClick={loadPending}
          className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:text-white"
        >
          Refresh
        </button>
      </div>

      {errorMsg ? (
        <p className="rounded-lg border border-rose-500/40 bg-rose-950/40 p-2 text-xs text-rose-300">
          {errorMsg}
        </p>
      ) : null}

      {loading ? (
        <p className="text-xs text-slate-400">Loading pending stories...</p>
      ) : stories.length === 0 ? (
        <p className="text-xs text-slate-400">No stories waiting for review.</p>
      ) : (
        <div className="space-y-3">
          {stories.map((item) => (
            <div
              key={item.id}
              className="space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  {item.role ? (
                    <p className="text-xs text-slate-400">{item.role}</p>
                  ) : null}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => setStatus(item.id, "approved")}
                    className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => setStatus(item.id, "rejected")}
                    className="rounded-lg border border-rose-500/60 px-3 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-950 disabled:opacity-50"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => removeStory(item.id)}
                    className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:text-white disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-200">{item.full_story}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
