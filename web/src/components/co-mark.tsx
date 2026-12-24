
import { instrumentSerif } from "@/lib/fonts";

// Personal brand mark for My Career-Ops.
// AR represents Abdul Raheem.
export function CoMark({ size = 28 }: { size?: number }) {
  return (
    <span
      aria-label="Abdul Raheem"
      role="img"
      className={`${instrumentSerif.className} inline-flex shrink-0 items-center justify-center rounded-md bg-brand text-white`}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.78),
        letterSpacing: "0.01em",
        lineHeight: 1,
        paddingBottom: Math.round(size * 0.08),
      }}
    >
      AR
    </span>
  );
}
