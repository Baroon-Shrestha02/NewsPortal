"use client";

import Image from "next/image";
import { Clock } from "lucide-react";

export default function MainHighlights({
  tag = "प्रत्यक्ष प्रशारण",
  title = "प्रतिनिधि सभाको बैठक ||LIVE||",
  authorName = "रातोपाटी संवाददाता",
  authorAvatar = null,
  publishedAt = "मङ्गलबार, २९ वैशाख २०८३",
  imageSrc = null,
  imageAlt = "",
  brandLogo = null,
}) {
  return (
    <article className="w-full container mx-auto px-4 py-8 font-[Mukta,sans-serif]">
      {/* ── Category tag ── */}
      <div className="flex justify-center mb-4">
        <span className="bg-[#c0392b] text-white text-sm font-semibold px-4 py-1.5 rounded-sm tracking-wide">
          {tag}
        </span>
      </div>

      {/* ── Title ── */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-[#c0392b] text-center leading-snug mb-4">
        {title}
      </h1>

      {/* ── Author + Date ── */}
      <div className="flex items-center justify-center gap-4 mb-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          {authorAvatar ? (
            <Image
              src={authorAvatar}
              alt={authorName}
              width={32}
              height={32}
              className="rounded-full object-cover border border-gray-200"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-[#c0392b] flex items-center justify-center text-white text-xs font-bold shrink-0">
              रा
            </div>
          )}
          <span className="font-semibold text-gray-700">{authorName}</span>
        </div>

        <span className="w-px h-4 bg-gray-300" />

        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-gray-400" />
          <span>{publishedAt}</span>
        </div>
      </div>

      {/* ── Image ── */}
      <div className="relative w-full rounded-lg overflow-hidden shadow-xl bg-gray-100 h-[420px] md:h-[560px]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt || title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <span className="text-gray-400 text-sm">No image</span>
          </div>
        )}

        {brandLogo ? (
          <div className="absolute top-3 right-3 pointer-events-none">
            <Image
              src={brandLogo}
              alt="Brand"
              width={48}
              height={48}
              className="object-contain rounded-sm"
            />
          </div>
        ) : (
          <div className="absolute top-3 right-3 bg-[#c0392b] text-white font-black leading-tight px-2 py-1.5 rounded-sm pointer-events-none text-center">
            <div className="text-lg leading-none">२त</div>
            <div className="tracking-widest text-[10px]">रातोपाटी</div>
          </div>
        )}
      </div>
    </article>
  );
}
