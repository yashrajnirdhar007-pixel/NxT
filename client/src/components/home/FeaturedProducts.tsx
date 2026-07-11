import ProductCard from "../products/ProductCard";
import { products } from "../../data/products";

export default function FeaturedProducts() {
    const featuredProducts = products.slice(0, 6);

    return (
        <section className="bg-[#020817] py-24">
            <div className="mx-auto max-w-7xl px-6">

                <div className="text-center">

                    <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                        Featured
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-white">
                        Featured Products
                    </h2>

                    <p className="mt-4 text-lg text-slate-400">
                        Hand-picked products recommended for you.
                    </p>

                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {featuredProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            id={product.id}
                            image={product.image}
                            name={product.name}
                            price={product.price}
                            rating={product.rating}
                            category={product.category}
                        />

                    ))}

                </div>

            </div>
        </section>
    );
}