/**
 * Party emblem, displayed exactly as the file in public/brand/logo.svg.
 * Do not recolor, crop, redraw, or edit that file.
 *
 * Source: Wikimedia Commons, File:Republican_Party_of_Albania.svg
 * https://commons.wikimedia.org/wiki/File:Republican_Party_of_Albania.svg
 * The Commons page carries a public-domain tag. Trademark rights still apply.
 * Public use needs authorization from the party.
 * The party's current wordmark will replace this file when it is supplied.
 *
 * On navy backgrounds, pass onDark so the emblem sits on a white plate.
 * The plate is only a backing; the SVG itself is unchanged.
 */
type LogoProps = {
  alt: string;
  onDark?: boolean;
  className?: string;
};

export function Logo({ alt, onDark = false, className = "h-14" }: LogoProps) {
  const image = (
    // The file must be served byte-for-byte. next/image would re-encode it.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo.svg"
      alt={alt}
      className={`w-auto ${className}`}
      decoding="async"
    />
  );

  if (!onDark) return image;

  return <span className="inline-flex bg-white p-1.5">{image}</span>;
}
