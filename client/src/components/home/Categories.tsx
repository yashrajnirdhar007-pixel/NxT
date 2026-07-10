import { Link } from "react-router-dom";

const categories = [
    {
        icon: "💻",
        title: "Laptop",
        description: "Powerful laptops for work, coding and gaming.",
    },
    {
        icon: "📱",
        title: "Mobile",
        description: "Latest smartphones from top brands.",
    },
    {
        icon: "🎧",
        title: "Audio",
        description: "Headphones, speakers and earbuds.",
    },
    {
        icon: "⌚",
        title: "Watch",
        description: "Fitness and smart wearable devices.",
    },
    {
        icon: "🎮",
        title: "Gaming",
        description: "Gaming consoles and accessories.",
    },
    {
        icon: "📷",
        title: "Camera",
        description: "Professional cameras and photography gear.",
    },
];

export default function Categories() {
    return (
        <section className="bg-[#020817] py-24">
            <div className="mx-auto max-w-7xl px-6">

                <div className="text-center">

                    <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                        Categories
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-white">
                        Shop By Category
                    </h2>

                    <p className="mt-4 text-lg text-slate-400">
                        Discover products across your favorite categories.
                    </p>

                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {categories.map((category) => (

                        <Link
                            key={category.title}
                            to={`/products?category=${category.title}`}
                            className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/20"
                        >

                            <div className="text-6xl transition-transform duration-300 group-hover:scale-110">
                                {category.icon}
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-white">
                                {category.title}
                            </h3>

                            <p className="mt-3 text-slate-400">
                                {category.description}
                            </p>

                            <div className="mt-8 inline-block rounded-xl border border-emerald-500 px-5 py-3 text-emerald-400 transition hover:bg-emerald-500 hover:text-white">
                                Explore →
                            </div>

                        </Link>

                    ))}

                </div>

            </div>
        </section>
    );
}