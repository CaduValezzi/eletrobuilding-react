"use client";

import { LinkButtonProps } from "./LinkButton.types";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import Link from "next/link";

const socialConfig = {
  whatsapp: {
    href: "https://wa.me/551149914110",
    icon: WhatsappIcon,
    className: "hover:border-social-whatsapp hover:text-social-whatsapp",
  },
  instagram: {
    href: "https://www.instagram.com/eletro.building/",
    icon: InstagramIcon,
    className: "hover:border-social-instagram hover:text-social-instagram",
  },
};

export function LinkButton({ className = "whatsapp" }: LinkButtonProps) {
  const social = socialConfig[className];

  if (!social) return null;

  const Icon = social.icon;

  return (
    <Link
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Acessar ${className}`}
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center border border-line text-foam transition-colors ${social.className}`}
    >
      <Icon />
    </Link>
  );
}