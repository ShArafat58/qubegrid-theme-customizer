import Image from "next/image";
import { products } from "@/data/products";
import { useTheme } from "@/store/theme-context";

export function FeaturedProductsSection() {
  const { featuredProducts } = useTheme();

  const visibleProducts = featuredProducts.productIds
    .flatMap((productId) => products.find(({ id }) => id === productId) ?? [])
    .slice(0, featuredProducts.productCount);

  return (
    <section
      id="featuredProducts"
      className="scroll-mt-24 px-5 py-14 @2xl:px-10 @2xl:py-20"
    >
      <h2 className="rise-on-scroll text-2xl font-semibold tracking-tight wrap-anywhere @2xl:text-4xl">
        {featuredProducts.heading}
      </h2>
      {visibleProducts.length > 0 ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 @4xl:grid-cols-4 @4xl:gap-x-6">
          {visibleProducts.map(({ id, name, price, image }) => (
            <li key={id} className="rise-on-scroll group">
              <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-store-secondary">
                <Image
                  src={image}
                  alt={name}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-sm font-medium">{name}</h3>
              <p className="mt-1 text-sm text-black/65">
                ৳{price.toLocaleString("en-US")}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-black/25 px-6 py-12 text-center text-sm text-black/65">
          Choose products to show them here.
        </p>
      )}
    </section>
  );
}
