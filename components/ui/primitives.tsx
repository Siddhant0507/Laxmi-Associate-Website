import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { HashLink } from "./HashLink";
import { Icon } from "./Icon";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] ${
        light ? "text-gold" : "text-gold-deep"
      }`}
    >
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center [&>p:first-child]:justify-center" : ""}`}>
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <Tag
        className={`mt-5 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </Tag>
      {intro ? (
        <p
          className={`mt-6 text-base leading-relaxed text-pretty sm:text-lg ${
            light ? "text-sand/80" : "text-stone"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

type ButtonVariant = "primary" | "outline" | "light" | "ghost";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-charcoal text-white hover:bg-gold-deep focus-visible:outline-charcoal",
  outline:
    "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white focus-visible:outline-charcoal",
  light:
    "bg-white text-charcoal hover:bg-gold hover:text-white focus-visible:outline-white",
  ghost:
    "border border-white/30 text-white hover:border-white hover:bg-white hover:text-charcoal focus-visible:outline-white",
};

export const buttonClass = (variant: ButtonVariant = "primary", extra = "") =>
  `group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${buttonStyles[variant]} ${extra}`;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
  ...rest
}: Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <HashLink href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow ? (
        <Icon
          name="arrowRight"
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      ) : null}
    </HashLink>
  );
}

export function TextLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-medium tracking-wide transition-colors ${
        light ? "text-sand hover:text-white" : "text-charcoal hover:text-gold-deep"
      }`}
    >
      <span className="border-b border-current/30 pb-0.5 transition-colors group-hover:border-current">
        {children}
      </span>
      <Icon
        name="arrowRight"
        size={15}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}

export function Placeholder({ children = "To be updated" }: { children?: ReactNode }) {
  return <span className="text-stone/70 italic">{children}</span>;
}
