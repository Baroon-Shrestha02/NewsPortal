"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// ── Small card (top-right 2 + bottom-right 2) ────────────────
function SmallCard({ article }) {
  return (
    <Link href={article.href || "#"} className="flex flex-col gap-2 group">
      <div className="relative w-full h-[160px] rounded-md overflow-hidden bg-gray-100 shrink-0">
        {article.imageSrc ? (
          <Image
            src={article.imageSrc}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-[#c0392b] flex items-center justify-center">
            <span className="text-white font-black text-2xl">रा</span>
          </div>
        )}
      </div>
      <p className="text-sm font-semibold text-gray-800 leading-snug group-hover:text-[#c0392b] transition-colors line-clamp-2">
        {article.title}
      </p>
    </Link>
  );
}

// ── Featured card (large left) ───────────────────────────────
function FeaturedCard({ article }) {
  return (
    <Link
      href={article.href || "#"}
      className="relative w-full h-full min-h-[420px] rounded-md overflow-hidden bg-gray-200 block group"
    >
      {article.imageSrc ? (
        <Image
          src={article.imageSrc}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          priority
        />
      ) : (
        <div className="w-full h-full bg-gray-300" />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Title on image */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-yellow-300 text-xl md:text-2xl font-extrabold leading-snug drop-shadow-md">
          {article.title}
        </p>
      </div>
    </Link>
  );
}

// ── Section Header ───────────────────────────────────────────
function SectionHeader({ title, moreLabel = "थप समाचार", moreHref = "#" }) {
  return (
    <div className="flex items-center justify-between mb-4 border-b-2 border-gray-200 pb-2">
      <h2 className="text-xl font-extrabold text-[#c0392b] tracking-wide">
        {title}
      </h2>
      <Link
        href={moreHref}
        className="flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-[#c0392b] transition-colors"
      >
        {moreLabel}
        <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}

// ── Navigate More Button ─────────────────────────────────────
function ViewMoreButton({ label = "थप समाचार हेर्नुहोस्", href = "#" }) {
  return (
    <div className="flex justify-center mt-8">
      <Link
        href={href}
        className="inline-flex items-center gap-2 border-2 border-[#c0392b] text-[#c0392b] font-bold text-sm px-6 py-2.5 rounded-sm hover:bg-[#c0392b] hover:text-white transition-colors duration-200"
      >
        {label}
        <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}

// ── Main Export ──────────────────────────────────────────────
/**
 * NewsSection — reusable news grid section
 *
 * Props:
 *   sectionTitle  {string}   — section heading, e.g. "खेलकुद"
 *   moreLabel     {string}   — "थप समाचार" link label
 *   moreHref      {string}   — "थप समाचार" link href
 *   viewMoreLabel {string}   — bottom button label
 *   viewMoreHref  {string}   — bottom button href
 *   articles      {Array}    — array of article objects (see shape below)
 *
 * Article shape:
 *   { title, imageSrc, href }
 *
 * Layout: first article = featured (large left), next 4 = 2×2 grid right
 */
export default function NewsSection({
  sectionTitle = "खेलकुद",
  moreLabel = "थप समाचार",
  moreHref = "#",
  viewMoreLabel = "थप समाचार हेर्नुहोस्",
  viewMoreHref = "#",
  articles = [],
}) {
  const featured = articles[0] || null;
  const secondary = articles.slice(1, 5);

  // Pad to 4 if fewer provided
  const grid = [
    ...secondary,
    ...Array(Math.max(0, 4 - secondary.length)).fill(null),
  ];

  return (
    <section className="w-full font-[Mukta,sans-serif]">
      <SectionHeader
        title={sectionTitle}
        moreLabel={moreLabel}
        moreHref={moreHref}
      />

      {/* ── Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] lg:grid-cols-[2fr_1fr_1fr] gap-4">
        {/* Featured — spans 2 rows on large screens */}
        <div className="lg:row-span-2">
          {featured ? (
            <FeaturedCard article={featured} />
          ) : (
            <div className="w-full min-h-[420px] rounded-md bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400 text-sm">No article</span>
            </div>
          )}
        </div>

        {/* Top-right 2 */}
        {grid
          .slice(0, 2)
          .map((article, i) =>
            article ? (
              <SmallCard key={article.href || i} article={article} />
            ) : (
              <div key={i} className="h-[200px] rounded-md bg-gray-100" />
            ),
          )}

        {/* Bottom-right 2 */}
        {grid
          .slice(2, 4)
          .map((article, i) =>
            article ? (
              <SmallCard key={article.href || i + 2} article={article} />
            ) : (
              <div key={i + 2} className="h-[200px] rounded-md bg-gray-100" />
            ),
          )}
      </div>

      {/* ── View more button ── */}
      <ViewMoreButton label={viewMoreLabel} href={viewMoreHref} />
    </section>
  );
}
