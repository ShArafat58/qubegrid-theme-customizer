import { Button } from "@/components/ui/Button";
import { useTheme } from "@/store/theme-context";

export function HeroSection() {
  const { hero } = useTheme();

  return (
    <section
      id="hero"
      style={{
        backgroundImage: `url(${JSON.stringify(hero.backgroundImageUrl)})`,
      }}
      className="bg-store-primary bg-cover bg-center text-store-on-primary"
    >
      <div className="flex min-h-120 flex-col items-start justify-end gap-5 bg-linear-to-t from-store-primary/95 via-store-primary/75 to-store-primary/10 px-5 py-12 @2xl:min-h-136 @2xl:justify-center @2xl:bg-linear-to-r @2xl:px-10">
        <h2 className="rise-in max-w-lg text-4xl font-semibold tracking-tight text-balance wrap-anywhere @2xl:text-6xl">
          {hero.heading}
        </h2>
        <p className="rise-in max-w-sm text-pretty [animation-delay:120ms] @2xl:text-lg">
          {hero.subheading}
        </p>
        {hero.buttonText && (
          <div className="rise-in mt-3 [animation-delay:240ms]">
            <Button href={hero.buttonUrl}>{hero.buttonText}</Button>
          </div>
        )}
      </div>
    </section>
  );
}
