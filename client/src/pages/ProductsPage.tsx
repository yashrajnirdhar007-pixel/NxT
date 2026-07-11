import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import ProductCard from "../components/products/ProductCard";
import { products } from "../data/products";

export default function ProductsPage() {
    const [searchParams] = useSearchParams();

    const aiSearch = searchParams.get("search") || "";

    const [search, setSearch] = useState(aiSearch);
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("Default");

    useEffect(() => {
        if (aiSearch) {
            setSearch(aiSearch);

            const text = aiSearch.toLowerCase();

            if (
                text.includes("laptop") ||
                text.includes("macbook") ||
                text.includes("dell")
            ) {
                setCategory("Laptop");
            } else if (
                text.includes("phone") ||
                text.includes("iphone") ||
                text.includes("mobile") ||
                text.includes("samsung")
            ) {
                setCategory("Mobile");
            } else if (
                text.includes("headphone") ||
                text.includes("earbuds") ||
                text.includes("audio") ||
                text.includes("sony")
            ) {
                setCategory("Audio");
            } else if (
                text.includes("watch")
            ) {
                setCategory("Watch");
            } else if (
                text.includes("gaming") ||
                text.includes("ps5") ||
                text.includes("playstation")
            ) {
                setCategory("Gaming");
            } else if (
                text.includes("camera") ||
                text.includes("canon")
            ) {
                setCategory("Camera");
            } else {
                setCategory("All");
            }
        }
    }, [aiSearch]);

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
        const query = search.toLowerCase();

        const matchSearch =
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        const matchCategory =
            category === "All" ||
            product.category === category;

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
                    Discover Premium Electronics
                </p>

                {/* Search */}

                <input
                    type="text"
                    placeholder="🔍 Search Products..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="mb-6 w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-white outline-none focus:border-emerald-500"
                />

                {/* Filters */}

                <div className="mb-8 grid gap-4 md:grid-cols-2">

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-white"
                    >
                        {categories.map((cat) => (
                            <option
                                key={cat}
                                value={cat}
                            >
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
                        <option value="Default">
                            Default
                        </option>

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

                {/* AI Search Tags */}

                {aiSearch && (
                    <div className="mb-8 flex flex-wrap gap-3">

                        <span className="rounded-full bg-emerald-500 px-4 py-2 text-white">
                            AI Search
                        </span>

                        <span className="rounded-full bg-slate-700 px-4 py-2 text-white">
                            {aiSearch}
                        </span>

                    </div>
                )}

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
                            category={product.category}
                        />

                    ))}

                </div>

                {filteredProducts.length === 0 && (

                    <div className="mt-20 text-center">

                        <h2 className="text-4xl font-bold text-white">
                            No Products Found
                        </h2>

                        <p className="mt-4 text-slate-400">
                            Try another search or change your filters.
                        </p>

                    </div>

                )}

            </section>

        </div>
    );
}

