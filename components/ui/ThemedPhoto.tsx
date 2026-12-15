import Image, { type ImageProps } from "next/image";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

type Props = Omit<ImageProps, "src" | "alt"> & { alt?: string };

/**
 * The portrait for the current theme: the dark-background photo in dark mode, the white-background photo in light mode.
 * Both are in the markup, but the hidden one is lazy-loaded so it is only fetched when the theme switches.
 */
export function ThemedPhoto({ alt = "", className, priority, ...rest }: Props) {
  return (
    <>
      <Image {...rest} src={profile.photo} alt={alt} priority={priority} className={cn(className, "hidden dark:block")} />
      <Image {...rest} src={profile.photoLight} alt={alt} loading="lazy" className={cn(className, "block dark:hidden")} />
    </>
  );
}
