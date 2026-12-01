import type { ReactNode } from "react";
import Link from "next/link";

/* Friendly labels for internal links written as bare paths in post content */
const PATH_LABELS: Record<string, string> = {
  "/booking":    "Đặt vé",
  "/activities": "Trải nghiệm",
  "/dining":     "Ẩm thực",
  "/pricing":    "Bảng giá",
  "/directions": "Đường đến",
  "/contact":    "Liên hệ",
  "/blog":       "Cẩm nang",
  "/gallery":    "Thư viện ảnh",
  "/about":      "Giới thiệu",
  "/events":     "Sự kiện",
  "/faq":        "Hỏi đáp",
};

function parseInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\/[a-z0-9][a-z0-9/_-]*)/gi);
  if (parts.length === 1) return text;
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**"))
      return <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>;
    if (p.startsWith("*") && p.endsWith("*"))
      return <em key={i}>{p.slice(1, -1)}</em>;
    if (p.startsWith("`") && p.endsWith("`"))
      return <code key={i} className="rounded-md bg-sand px-1.5 py-0.5 font-mono text-[0.85em] text-ink">{p.slice(1, -1)}</code>;
    if (/^\/[a-z0-9][a-z0-9/_-]*$/i.test(p))
      return <Link key={i} href={p} className="font-semibold text-jade underline decoration-jade/30 underline-offset-4 transition hover:text-sun-600 hover:decoration-sun-600">{PATH_LABELS[p] ?? p}</Link>;
    return p;
  });
}

function getHeading(line: string) {
  const match = line.match(/^(#{1,4})\s*(.+)$/);
  if (!match) return null;
  return { level: match[1].length, text: match[2].trim() };
}

interface Props {
  content: string;
  className?: string;
}

export default function MarkdownContent({ content, className = "" }: Props) {
  const lines = content
    .replace(/\r\n/g, "\n")
    .replace(/\s+(#{1,4}\s+)/g, "\n$1")
    .replace(/\s+(-\s+)/g, "\n$1")
    .trim()
    .split("\n");

  const nodes: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  function flushParagraph() {
    if (!paragraph.length) return;
    const text = paragraph.join(" ").trim();
    if (text) {
      nodes.push(
        <p key={`p-${nodes.length}`}>
          {parseInline(text)}
        </p>
      );
    }
    paragraph = [];
  }

  function flushList() {
    if (!list.length) return;
    nodes.push(
      <ul key={`ul-${nodes.length}`} className="space-y-2.5 pl-1">
        {list.map((item, li) => (
          <li key={li} className="flex items-start gap-3">
            <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
            <span>{parseInline(item)}</span>
          </li>
        ))}
      </ul>
    );
    list = [];
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line === "---") {
      flushParagraph();
      flushList();
      nodes.push(<hr key={`hr-${nodes.length}`} className="my-4 border-ink/10" />);
      continue;
    }

    const heading = getHeading(line);
    if (heading) {
      flushParagraph();
      flushList();
      if (heading.level === 1) {
        /* The page already renders the post title as <h1>; skip a duplicate opening title */
        if (nodes.length === 0) continue;
        nodes.push(
          <h2 key={`h1-${nodes.length}`} className="!mt-12 font-display text-[clamp(1.6rem,3vw,2.1rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
            {parseInline(heading.text)}
          </h2>
        );
      } else if (heading.level === 2) {
        nodes.push(
          <h2 key={`h2-${nodes.length}`} className="!mt-12 font-display text-[clamp(1.45rem,2.6vw,1.85rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
            {parseInline(heading.text)}
          </h2>
        );
      } else if (heading.level === 3) {
        nodes.push(
          <h3 key={`h3-${nodes.length}`} className="!mt-8 font-sans text-[19px] font-semibold tracking-normal text-ink">
            {parseInline(heading.text)}
          </h3>
        );
      } else {
        nodes.push(
          <h4 key={`h4-${nodes.length}`} className="!mt-6 font-sans text-[17px] font-semibold tracking-normal text-ink">
            {parseInline(heading.text)}
          </h4>
        );
      }
      continue;
    }

    const image = line.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/);
    if (image) {
      flushParagraph();
      flushList();
      const [, alt, src] = image;
      nodes.push(
        <figure key={`img-${nodes.length}`} className="!my-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-[22px] bg-sand object-cover"
          />
          {alt && (
            <figcaption className="mt-3 text-center text-[14px] text-[#6B7671]">{alt}</figcaption>
          )}
        </figure>
      );
      continue;
    }

    if (/^[-*] /.test(line)) {
      flushParagraph();
      list.push(line.slice(2).trim());
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();

  return (
    <div className={`space-y-5 text-[17px] leading-[1.8] text-[#3B4A44] ${className}`}>
      {nodes}
    </div>
  );
}
