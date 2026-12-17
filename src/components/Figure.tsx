// Captioned image for case studies. `narrow` keeps phone-sized screenshots from blowing up.
export function Figure({ src, alt, caption, narrow }: { src: string; alt: string; caption?: string; narrow?: boolean }) {
  return (
    <figure className="my-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`mx-auto block h-auto w-full rounded-lg ring-1 ring-rule ${narrow ? "max-w-[324px]" : ""}`}
      />
      {caption && <figcaption className="mt-3 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
