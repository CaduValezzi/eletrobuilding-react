import { LinkButtonProps } from "./LinkButton.types"
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import Link from "next/link";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

export function LinkButton({ className = "none" }: LinkButtonProps) {
  const href =
    className === "whatsapp"
      ? "https://wa.me/551149914110"
      : className === "instagram"
        ? "https://www.instagram.com/eletro.building/"
        : "#";

  return (
    <Link
      href={href}
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center border border-line text-foam transition-colors hover:border-volt hover:text-volt-dim ${className}`}
    >
      {className === "whatsapp" ? (
        <WhatsappIcon />
      ) : className === "instagram" ? (
        <InstagramIcon />
      ) : "?"}
    </Link>
  );
}
