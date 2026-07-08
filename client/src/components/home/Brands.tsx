export default function TopBrands() {
    const brands = [
        "🍎 Apple",
        "📱 Samsung",
        "💻 Dell",
        "🎧 Sony",
        "👟 Nike",
        "👕 Adidas",
    ];

    return (
        <section className="bg-[#020817] py-20">
            <div className="mx-auto max-w-7xl px-6">

                <h2 className="mb-12 text-center text-4xl font-bold text-white">
                    Top Brands
                </h2>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {brands.map((brand) => (
                        <div
                            key={brand}
                            className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-2xl font-bold text-white transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-500/20"
                        >
                            {brand}
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}