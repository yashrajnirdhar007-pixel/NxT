import { Link } from "react-router-dom";

import macbook from "../products/macbook/1.png";
import samsung from "../products/samsung-a35/1.png";
import dell from "../products/dell-g15/1.png";
import sony from "../products/sony/1.png";
import canon from "../products/canon/1.png";

const brands = [
    {
        name: "Apple",
        image: macbook,
        items: "15+ Products",
    },
    {
        name: "Samsung",
        image: samsung,
        items: "10+ Products",
    },
    {
        name: "Dell",
        image: dell,
        items: "8+ Products",
    },
    {
        name: "Sony",
        image: sony,
        items: "12+ Products",
    },
    {
        name: "Canon",
        image: canon,
        items: "5+ Products",
    },
];

export default function Brands() {
    return (
        <section className="bg-[#020817] py-24">
            <div className="mx-auto max-w-7xl px-6">

                <div className="text-center">

                    <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                        Shop By Brand
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-white">
                        Top Brands
                    </h2>

                    <p className="mt-4 text-lg text-slate-400">
                        Choose your favourite technology brands.
                    </p>

                </div>

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">

                    {brands.map((brand) => (

                        <Link
                            key={brand.name}
                            to={`/products?brand=${brand.name}`}
                            className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/20"
                        >

                            <div className="h-48 overflow-hidden bg-slate-800">

                                <img
                                    src={brand.image}
                                    alt={brand.name}
                                    className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-110"
                                />

                            </div>

                            <div className="p-6">

                                <h3 className="text-2xl font-bold text-white">
                                    {brand.name}
                                </h3>

                                <p className="mt-2 text-slate-400">
                                    {brand.items}
                                </p>

                                <button className="mt-5 rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600">
                                    Shop Now →
                                </button>

                            </div>

                        </Link>

                    ))}

                </div>

            </div>
        </section>
    );
}