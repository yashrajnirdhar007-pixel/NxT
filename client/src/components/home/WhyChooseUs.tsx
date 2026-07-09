export default function WhyChooseUs() {
    const features = [
        {
            icon: "🚚",
            title: "Free Shipping",
            description: "Free delivery on all orders above ₹999",
        },
        {
            icon: "🔒",
            title: "Secure Payments",
            description: "100% secure online payment gateway",
        },
        {
            icon: "💎",
            title: "Premium Quality",
            description: "Only genuine and premium products",
        },
        {
            icon: "🎧",
            title: "24/7 Support",
            description: "Friendly customer support anytime",
        },
    ];

    return (
        <section className="bg-slate-900 py-20">
            <div className="mx-auto max-w-7xl px-6">

                <h2 className="mb-12 text-center text-5xl font-bold text-white">
                    Why Choose NxT Store?
                </h2>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

                    {features.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-3xl border border-slate-700 bg-slate-800 p-8 text-center transition hover:border-emerald-500 hover:-translate-y-2"
                        >
                            <div className="text-6xl">
                                {item.icon}
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-white">
                                {item.title}
                            </h3>

                            <p className="mt-4 text-slate-400">
                                {item.description}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}