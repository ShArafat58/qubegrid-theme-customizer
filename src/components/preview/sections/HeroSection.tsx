import { Reveal } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/store/theme-context";

export function HeroSection() {
  const { hero } = useTheme();

  return (
    <section className="relative overflow-hidden bg-store-primary text-store-on-primary">
      <Reveal className="absolute inset-0">
        <div
          style={{
            backgroundImage: `url(${JSON.stringify(hero.backgroundImageUrl)})`,
          }}
          className="reveal-image size-full bg-cover bg-center"
        />
      </Reveal>
      <div className="relative flex min-h-[min(30rem,60cqh)] flex-col items-start justify-end gap-5 bg-linear-to-t from-store-primary/95 via-store-primary/75 to-store-primary/10 px-5 py-12 @2xl:min-h-136 @2xl:justify-center @2xl:bg-linear-to-r @2xl:px-10">
        <Reveal delay={150}>
          <h2 className="max-w-lg text-4xl font-semibold tracking-tight text-balance wrap-anywhere @2xl:text-6xl">
            {hero.heading}
          </h2>
        </Reveal>
        <Reveal delay={300}>
          <p className="max-w-sm text-pretty @2xl:text-lg">{hero.subheading}</p>
        </Reveal>
        {hero.buttonText && (
          <Reveal delay={450} className="mt-3">
            <Button href={hero.buttonUrl}>{hero.buttonText}</Button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
