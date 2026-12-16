import Image from "next/image";
import { Reveal } from "@/components/animation/Reveal";
import { products } from "@/data/products";
import { useTheme } from "@/store/theme-context";

export function FeaturedProductsSection() {
  const { featuredProducts } = useTheme();

  const visibleProducts = featuredProducts.productIds
    .flatMap((productId) => products.find(({ id }) => id === productId) ?? [])
    .slice(0, featuredProducts.productCount);

  const columns = visibleProducts.length % 3 === 0 ? 3 : 4;

  return (
    <section className="overflow-hidden px-5 py-14 @2xl:px-10 @2xl:py-20">
      <Reveal>
        <h2 className="text-2xl font-semibold tracking-tight wrap-anywhere @2xl:text-4xl">
          {featuredProducts.heading}
        </h2>
      </Reveal>
      {visibleProducts.length > 0 ? (
        <ul
          className={`mt-8 grid grid-cols-2 gap-x-4 gap-y-8 @3xl:gap-x-6 ${columns === 3 ? "@2xl:grid-cols-3" : "@3xl:grid-cols-4"}`}
        >
          {visibleProducts.map(({ id, name, price, image }, index) => (
            <Reveal as="li" key={id} delay={(index % columns) * 120}>
              <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-store-secondary">
                <Image
                  src={image}
                  alt={name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="reveal-image object-cover"
                />
              </div>
              <h3 className="mt-3 text-sm font-medium">{name}</h3>
              <p className="mt-1 text-sm text-store-primary lining-nums">
                ৳{price.toLocaleString("en-US")}
              </p>
            </Reveal>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-black/25 px-6 py-12 text-center text-sm text-black/65">
          Select products to show them here.
        </p>
      )}
    </section>
  );
}
