import { Button } from "@/components/ui/Button";

export function Storefront() {
  return (
    <>
      <section className="flex min-h-full flex-col items-center justify-center gap-5 bg-accent px-6 py-16 text-center text-cream">
        <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance @2xl:text-6xl">
          Clothes made for slow days
        </h2>
        <p className="max-w-md text-cream/90">
          Soft cotton and easy shapes, cut and sewn in Dhaka.
        </p>
        <Button href="#collection" className="mt-3">
          Discover more
        </Button>
      </section>
      <section
        id="collection"
        className="flex min-h-full items-center px-6 py-16 @2xl:px-16"
      >
        <div className="rise-on-scroll">
          <h2 className="text-3xl font-semibold tracking-tight">
            The new collection
          </h2>
          <p className="mt-3 max-w-md text-muted">
            Twelve everyday pieces that work together, from kurtas to wide
            trousers.
          </p>
        </div>
      </section>
    </>
  );
}
