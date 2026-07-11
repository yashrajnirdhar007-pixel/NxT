import { Link } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import { useCart } from "../context/CartContext";

export default function CartPage() {
    const {
        cart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
    } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="mx-auto max-w-6xl px-6 py-16">

                <h1 className="mb-10 text-5xl font-bold text-white">
                    Shopping Cart
                </h1>

                {cart.length === 0 ? (
                    <div className="rounded-3xl bg-slate-900 p-12 text-center">
                        <h2 className="text-3xl font-bold text-white">
                            Your Cart is Empty 🛒
                        </h2>

                        <p className="mt-4 text-slate-400">
                            Add products to your cart.
                        </p>

                        <Link
                            to="/products"
                            className="mt-8 inline-block rounded-xl bg-emerald-500 px-8 py-3 font-bold text-white hover:bg-emerald-600"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="space-y-6">

                            {cart.map((item) => (
                                <div
                                    key={item.productId}
                                    className="flex items-center justify-between rounded-3xl bg-slate-900 p-6"
                                >
                                    <div className="flex items-center gap-6">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-24 w-24 rounded-2xl bg-slate-800 object-contain p-2"
                                        />

                                        <div>

                                            <h2 className="text-2xl font-bold text-white">
                                                {item.name}
                                            </h2>

                                            <p className="mt-2 text-emerald-400">
                                                ₹{item.price.toLocaleString()}
                                            </p>

                                        </div>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item.productId)
                                            }
                                            className="rounded-lg bg-slate-700 px-4 py-2 text-white"
                                        >
                                            −
                                        </button>

                                        <span className="w-8 text-center text-xl text-white">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item.productId)
                                            }
                                            className="rounded-lg bg-emerald-500 px-4 py-2 text-white hover:bg-emerald-600"
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        onClick={() =>
                                            removeFromCart(item.productId)
                                        }
                                        className="rounded-xl bg-red-500 px-5 py-3 text-white transition hover:bg-red-600"
                                    >
                                        Remove
                                    </button>

                                </div>
                            ))}

                        </div>

                        <div className="mt-12 rounded-3xl bg-slate-900 p-8">

                            <div className="flex items-center justify-between">

                                <h2 className="text-3xl font-bold text-white">
                                    Total
                                </h2>

                                <h2 className="text-4xl font-bold text-emerald-400">
                                    ₹{total.toLocaleString()}
                                </h2>

                            </div>

                            <Link
                                to="/address"
                                className="mt-8 block w-full rounded-2xl bg-emerald-500 py-4 text-center text-xl font-bold text-white transition hover:bg-emerald-600"
                            >
                                Continue to Address →
                            </Link>

                        </div>
                    </>
                )}

            </div>
        </div>
    );
}