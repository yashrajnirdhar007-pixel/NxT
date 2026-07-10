import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

export default function AISearch() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const handleSearch = () => {
        if (search.trim() === "") return;

        navigate(
            `/products?search=${encodeURIComponent(search)}`
        );
    };

    const quickSearch = (text: string) => {
        navigate(
            `/products?search=${encodeURIComponent(text)}`
        );
    };

    return (
        <section className="bg-[#020817] py-24">
            <div className="mx-auto max-w-7xl px-6">

                <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 p-10 shadow-2xl">

                    <div className="text-center">

                        <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-400">
                            🤖 AI Powered Search
                        </span>

                        <h2 className="mt-6 text-5xl font-bold text-white">
                            Find Products
                            <span className="text-emerald-400">
                                {" "}
                                Smarter
                            </span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
                            Describe what you need in plain English and let AI help you discover the perfect product.
                        </p>

                    </div>

                    <div className="mx-auto mt-12 flex max-w-3xl">

                        <div className="relative w-full">

                            <FiSearch
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                                size={22}
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleSearch();
                                    }
                                }}
                                placeholder="Example: Gaming laptop under ₹80,000"
                                className="w-full rounded-l-2xl border border-slate-700 bg-slate-950 py-5 pl-14 pr-4 text-white outline-none focus:border-emerald-400"
                            />

                        </div>

                        <button
                            onClick={handleSearch}
                            className="rounded-r-2xl bg-emerald-500 px-8 font-semibold text-white transition hover:bg-emerald-600"
                        >
                            Ask AI
                        </button>

                    </div>

                    <div className="mt-10 flex flex-wrap justify-center gap-4">

                        <button
                            onClick={() =>
                                quickSearch("Best Phone")
                            }
                            className="rounded-full border border-slate-700 px-4 py-2 text-slate-300 hover:border-emerald-400 hover:text-emerald-400"
                        >
                            📱 Best Phone
                        </button>

                        <button
                            onClick={() =>
                                quickSearch("Laptop")
                            }
                            className="rounded-full border border-slate-700 px-4 py-2 text-slate-300 hover:border-emerald-400 hover:text-emerald-400"
                        >
                            💻 Coding Laptop
                        </button>

                        <button
                            onClick={() =>
                                quickSearch("Sony")
                            }
                            className="rounded-full border border-slate-700 px-4 py-2 text-slate-300 hover:border-emerald-400 hover:text-emerald-400"
                        >
                            🎧 Wireless Headphones
                        </button>

                    </div>

                </div>

            </div>
        </section>
    );
}