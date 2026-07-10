import { Link } from "react-router-dom";

const brands = [
    {
        name: "Apple",
        icon: "🍎",
    },
    {
        name: "Samsung",
        icon: "📱",
    },
    {
        name: "Dell",
        icon: "💻",
    },
    {
        name: "Sony",
        icon: "🎧",
    },
    {
        name: "Canon",
        icon: "📷",
    },
];

export default function Brands() {
    return (
        <section className="bg-[#020817] py-20">
            <div className="mx-auto max-w-7xl px-6">

                <div className="text-center">

                    <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                        Brands
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-white">
                        Top Brands
                    </h2>

                    <p className="mt-4 text-lg text-slate-400">
                        Shop your favorite brands.
                    </p>

                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-5">

                    {brands.map((brand) => (

                        <Link
                            key={brand.name}
                            to={`/products?brand=${brand.name}`}
                            className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-500/20"
                        >

                            <div className="text-6xl">

                                {brand.icon}

                            </div>

                            <h2 className="mt-6 text-2xl font-bold text-white">

                                {brand.name}

                            </h2>

                            <p className="mt-4 text-slate-400">

                                View Products →

                            </p>

                        </Link>

                    ))}

                </div>

            </div>
        </section>
    );
}