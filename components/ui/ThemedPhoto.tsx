import Image, { type ImageProps } from "next/image";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

type Props = Omit<ImageProps, "src" | "alt"> & { alt?: string };

/**
 * The portrait for the current theme: the dark-background photo in dark mode, the white-background photo in light mode.
 * Both are in the markup. The light one is lazy-loaded unless the photo is above the fold (`priority`), where it may be the largest paint.
 */
export function ThemedPhoto({ alt = "", className, priority, ...rest }: Props) {
  return (
    <>
      <Image {...rest} src={profile.photo} alt={alt} priority={priority} className={cn(className, "hidden dark:block")} />
      <Image {...rest} src={profile.photoLight} alt={alt} loading={priority ? "eager" : "lazy"} className={cn(className, "block dark:hidden")} />
    </>
  );
}
