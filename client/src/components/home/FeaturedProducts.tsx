import { FiHeart, FiShoppingCart } from "react-icons/fi";

const products = [
    {
        id: 1,
        image: "💻",
        name: "MacBook Pro M4",
        price: "₹1,49,999",
        oldPrice: "₹1,69,999",
        rating: "4.9",
    },
    {
        id: 2,
        image: "📱",
        name: "iPhone 16 Pro",
        price: "₹1,19,999",
        oldPrice: "₹1,29,999",
        rating: "4.8",
    },
    {
        id: 3,
        image: "🎧",
        name: "Sony WH-1000XM5",
        price: "₹24,999",
        oldPrice: "₹29,999",
        rating: "4.7",
    },
];

export default function FeaturedProducts() {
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

                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/20"
                        >
                            {/* Product Image */}
                            <div className="flex h-60 items-center justify-center bg-slate-800 text-8xl">
                                {product.image}
                            </div>

                            {/* Product Info */}
                            <div className="p-6">

                                <div className="flex items-center justify-between">

                                    <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-sm text-yellow-400">
                                        ⭐ {product.rating}
                                    </span>

                                    <FiHeart className="cursor-pointer text-slate-400 hover:text-red-500" />

                                </div>

                                <h3 className="mt-5 text-2xl font-bold text-white">
                                    {product.name}
                                </h3>

                                <div className="mt-4 flex items-center gap-3">

                                    <span className="text-2xl font-bold text-emerald-400">
                                        {product.price}
                                    </span>

                                    <span className="text-slate-500 line-through">
                                        {product.oldPrice}
                                    </span>

                                </div>

                                <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-4 font-semibold text-white transition hover:bg-emerald-600">

                                    <FiShoppingCart />

                                    Add to Cart

                                </button>

                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}