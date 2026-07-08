import { useState } from "react";
import Navbar from "../components/common/Navbar";
import ProductCard from "../components/products/ProductCard";
import { products } from "../data/products";

export default function ProductsPage() {
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <section className="mx-auto max-w-7xl px-6 py-20">
                <h1 className="mb-4 text-center text-5xl font-bold text-white">
                    Our Products
                </h1>

                <p className="mb-12 text-center text-slate-400">
                    Search your favorite products.
                </p>

                <div className="mb-12 flex justify-center">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full max-w-xl rounded-xl border border-slate-700 bg-slate-900 px-6 py-4 text-white outline-none focus:border-emerald-500"
                    />
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            image={product.image}
                            name={product.name}
                            price={product.price}
                            rating={product.rating}
                        />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <p className="mt-10 text-center text-slate-400">
                        No products found.
                    </p>
                )}
            </section>
        </div>
    );
}