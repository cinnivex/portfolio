"use client";
import { useState } from "react";
import type { Project } from "@/content/projects";

// Loads the player only after a click, so pages stay fast.
export function VideoEmbed({ video, title }: { video: NonNullable<Project["video"]>; title: string }) {
  const [playing, setPlaying] = useState(false);
  const src =
    video.kind === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`
      : `https://www.loom.com/embed/${video.id}?autoplay=1`;
  const poster = video.poster ?? (video.kind === "youtube" ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` : undefined);

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-ink ring-1 ring-rule">
      {playing ? (
        <iframe
          src={src}
          title={`Demo video: ${title}`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`Play demo video: ${title}`}
        >
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          )}
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-paper transition-transform duration-300 group-hover:scale-110">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
