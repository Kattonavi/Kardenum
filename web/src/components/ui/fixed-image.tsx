/** What an imported picture gives: its address in the build and its size. */
type Picture = { readonly src: string; readonly width: number; readonly height: number };

/**
 * The two files of each drawn width: at 1x and at 2x. They are widths of the optimizer
 * (next.config.ts, images.deviceSizes): it refuses any other, and the browser tests load every
 * cover at both densities (e2e/home.spec.ts).
 */
const FILES = { 640: [640, 1290], 750: [750, 1536] } as const;

/** The address the optimizer of Next serves a picture of the build at, by width (its one quality: 75). */
const optimized = (src: string, width: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

/**
 * A picture that is drawn about as wide at every window width (the cover of a card: some 640 px
 * on a phone at 2x and on a desktop at 1x). The browser picks its file by pixel density ("1x,
 * 2x"), which writes two addresses in the page where `sizes` writes one per width of the
 * optimizer, ten of them: the home page shows its covers inside a document that has to fit in the
 * first TCP flight.
 *
 * It writes those two addresses itself instead of asking next/image for them (PlainImage does):
 * the home page is drawn in the browser, and the code of next/image would travel with it, some
 * 4 KB for two lines of text. Same file, same optimizer, same format by what the browser accepts.
 * Always lazy: a cover is never on the first screen.
 */
export function FixedImage({ picture, alt, width, className }: { picture: Picture; alt: string; width: keyof typeof FILES; className?: string }) {
  const [single, double] = FILES[width];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the files are the ones of Next's optimizer (see above)
    <img
      alt={alt}
      width={width}
      height={Math.round((width * picture.height) / picture.width)}
      loading="lazy"
      decoding="async"
      srcSet={`${optimized(picture.src, single)} 1x, ${optimized(picture.src, double)} 2x`}
      src={optimized(picture.src, double)}
      className={className}
    />
  );
}
