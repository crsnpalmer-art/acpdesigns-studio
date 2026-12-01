import Image from "next/image";
import { appIcons } from "@/content/app-icons";
import shared from "./screening.module.css";

/**
 * An app's own icon, drawn as a rounded tile. Renders nothing for an app without one.
 * The icon is decoration beside the app's written name, so it carries no alt text.
 */
export function AppIcon({
  name,
  size,
  className,
}: {
  name: string;
  size: number;
  className?: string;
}) {
  const src = appIcons[name];
  if (!src) return null;

  return (
    <Image
      className={`${shared.appIcon}${className ? ` ${className}` : ""}`}
      src={src}
      alt=""
      width={size}
      height={size}
    />
  );
}
