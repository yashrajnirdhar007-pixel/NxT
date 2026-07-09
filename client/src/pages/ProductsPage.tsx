import { useState } from "react";
import Navbar from "../components/common/Navbar";
import ProductCard from "../components/products/ProductCard";
import { products } from "../data/products";

export default function ProductsPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("Default");

    const categories = [
        "All",
        "Laptop",
        "Mobile",
        "Audio",
        "Watch",
        "Gaming",
        "Camera",
    ];

    let filteredProducts = products.filter((product) => {
        const matchSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "All" || product.category === category;

        return matchSearch && matchCategory;
    });

    if (sort === "Low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "High") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (sort === "Rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <section className="mx-auto max-w-7xl px-6 py-20">

                <h1 className="mb-3 text-center text-5xl font-bold text-white">
                    Our Products
                </h1>

                <p className="mb-12 text-center text-slate-400">
                    Discover premium electronics
                </p>

                {/* Search */}

                <input
                    type="text"
                    placeholder="🔍 Search Products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="mb-6 w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-white"
                />

                {/* Filters */}

                <div className="mb-10 grid gap-4 md:grid-cols-2">

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-white"
                    >
                        {categories.map((cat) => (
                            <option key={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sort}
                        onChange={(e) =>
                            setSort(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-white"
                    >
                        <option>Default</option>
                        <option value="Low">
                            Price Low → High
                        </option>

                        <option value="High">
                            Price High → Low
                        </option>

                        <option value="Rating">
                            Highest Rating
                        </option>

                    </select>

                </div>

                {/* Products */}

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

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
                    <h2 className="mt-20 text-center text-2xl text-white">
                        No Products Found
                    </h2>
                )}

            </section>
        </div>
    );
}