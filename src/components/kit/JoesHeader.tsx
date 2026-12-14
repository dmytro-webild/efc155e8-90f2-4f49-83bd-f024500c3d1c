import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type JoesHeaderProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: { text: string; href: string; onClick?: () => void };
  secondaryButton?: { text: string; href: string };
  align?: "center" | "left";
  className?: string;
};

const JoesHeader = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  align = "center",
  className,
}: JoesHeaderProps) => {
  const left = align === "left";
  return (
    <div className={cn("flex flex-col gap-3", left ? "items-start" : "items-center text-center", className)}>
      {tag && (
        <AppearOnScroll variant="fade">
          <div className="px-3.5 py-1 text-xs font-bold tracking-wider text-[#E8751A] uppercase card rounded-full w-fit border border-[#F5D6B3]">
            <p>{tag}</p>
          </div>
        </AppearOnScroll>
      )}
      {title && (
        <WordByWordReveal
          text={title}
          variant="fade-blur"
          tag="h2"
          className={cn(
            "text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#3B2314] leading-tight text-balance",
            left ? "text-left" : "md:max-w-4/5 text-center"
          )}
        />
      )}
      {description && (
        <WordByWordReveal
          text={description}
          variant="fade-blur"
          tag="p"
          className={cn(
            "text-sm sm:text-base text-[#6B4E3D] leading-relaxed text-balance",
            left ? "text-left max-w-xl" : "md:max-w-2/3 text-center"
          )}
        />
      )}
      {(primaryButton || secondaryButton) && (
        <AppearOnScroll variant="slide-up" delay={0.15}>
          <div className={cn("flex flex-wrap gap-3 mt-2", left ? "justify-start" : "justify-center")}>
            {primaryButton && (
              <a
                href={primaryButton.href}
                onClick={primaryButton.onClick}
                className="btn-primary"
              >
                {primaryButton.text}
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary">
                {secondaryButton.text}
              </a>
            )}
          </div>
        </AppearOnScroll>
      )}
    </div>
  );
};

export default JoesHeader;
