import Image from "next/image";

type BrandMarkProps = {
  size?: number;
};

export function BrandMark({ size = 40 }: BrandMarkProps) {
  return (
    <Image
      src="/brand/wardude.svg"
      alt=""
      width={size}
      height={size}
      unoptimized
      className="shrink-0"
    />
  );
}
