import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart } from "react-icons/fi";

import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";

export default function FeaturedProducts() {
    const { addToCart } = useCart();

    const featuredProducts = products.slice(0, 6);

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

                    {featuredProducts.map((product) => (

                        <div
                            key={product.id}
                            className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/20"
                        >

                            <Link to={`/product/${product.id}`}>

                                <div className="flex h-60 items-center justify-center bg-slate-800 text-8xl">

                                    {product.image}

                                </div>

                            </Link>

                            <div className="p-6">

                                <div className="flex items-center justify-between">

                                    <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-sm text-yellow-400">
                                        ⭐ {product.rating}
                                    </span>

                                    <FiHeart className="cursor-pointer text-slate-400 hover:text-red-500" />

                                </div>

                                <Link to={`/product/${product.id}`}>

                                    <h3 className="mt-5 text-2xl font-bold text-white hover:text-emerald-400">

                                        {product.name}

                                    </h3>

                                </Link>

                                <p className="mt-2 text-slate-400">

                                    {product.category}

                                </p>

                                <div className="mt-5">

                                    <span className="text-3xl font-bold text-emerald-400">

                                        ₹{product.price.toLocaleString()}

                                    </span>

                                </div>

                                <button
                                    onClick={() =>
                                        addToCart({
                                            productId: product.id,
                                            name: product.name,
                                            image: product.image,
                                            price: product.price,
                                            quantity: 1,
                                        })
                                    }
                                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-500 py-4 text-lg font-semibold text-white transition hover:bg-emerald-600"
                                >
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