import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import { useCart } from "../context/CartContext";

export default function PaymentPage() {
    const navigate = useNavigate();

    const { cart } = useCart();

    const [paymentMethod, setPaymentMethod] =
        useState("Cash on Delivery");

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const shipping = 0;

    const gst = Math.round(subtotal * 0.18);

    const total = subtotal + shipping + gst;

    const continueToReview = () => {
        // Save selected payment method
        localStorage.setItem(
            "paymentMethod",
            paymentMethod
        );

        navigate("/review-order");
    };

    return (
        <div className="min-h-screen bg-[#020817]">

            <Navbar />

            <div className="mx-auto max-w-7xl px-6 py-16">

                <h1 className="mb-12 text-center text-5xl font-bold text-white">
                    Payment
                </h1>

                <div className="grid gap-10 lg:grid-cols-2">

                    {/* Payment Methods */}

                    <div className="rounded-3xl bg-slate-900 p-8">

                        <h2 className="mb-8 text-3xl font-bold text-white">
                            Choose Payment Method
                        </h2>

                        <div className="space-y-5">

                            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-700 p-5">

                                <input
                                    type="radio"
                                    checked={
                                        paymentMethod ===
                                        "Cash on Delivery"
                                    }
                                    onChange={() =>
                                        setPaymentMethod(
                                            "Cash on Delivery"
                                        )
                                    }
                                />

                                <div>

                                    <h3 className="text-xl font-bold text-white">
                                        Cash on Delivery
                                    </h3>

                                    <p className="text-slate-400">
                                        Pay when your order arrives.
                                    </p>

                                </div>

                            </label>

                            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-700 p-5">

                                <input
                                    type="radio"
                                    checked={
                                        paymentMethod === "UPI"
                                    }
                                    onChange={() =>
                                        setPaymentMethod("UPI")
                                    }
                                />

                                <div>

                                    <h3 className="text-xl font-bold text-white">
                                        UPI
                                    </h3>

                                    <p className="text-slate-400">
                                        Google Pay, PhonePe, Paytm
                                    </p>

                                </div>

                            </label>

                            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-700 p-5">

                                <input
                                    type="radio"
                                    checked={
                                        paymentMethod ===
                                        "Debit / Credit Card"
                                    }
                                    onChange={() =>
                                        setPaymentMethod(
                                            "Debit / Credit Card"
                                        )
                                    }
                                />

                                <div>

                                    <h3 className="text-xl font-bold text-white">
                                        Debit / Credit Card
                                    </h3>

                                    <p className="text-slate-400">
                                        Visa, Mastercard, RuPay
                                    </p>

                                </div>

                            </label>

                            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-700 p-5">

                                <input
                                    type="radio"
                                    checked={
                                        paymentMethod ===
                                        "Net Banking"
                                    }
                                    onChange={() =>
                                        setPaymentMethod(
                                            "Net Banking"
                                        )
                                    }
                                />

                                <div>

                                    <h3 className="text-xl font-bold text-white">
                                        Net Banking
                                    </h3>

                                    <p className="text-slate-400">
                                        All Indian Banks Supported
                                    </p>

                                </div>

                            </label>

                        </div>

                    </div>

                    {/* Order Summary */}

                    <div className="rounded-3xl bg-slate-900 p-8">

                        <h2 className="mb-8 text-3xl font-bold text-white">
                            Order Summary
                        </h2>

                        {cart.map((item) => (

                            <div
                                key={item.productId}
                                className="mb-6 flex items-center justify-between border-b border-slate-700 pb-5"
                            >

                                <div>

                                    <h3 className="text-xl font-bold text-white">
                                        {item.name}
                                    </h3>

                                    <p className="text-slate-400">
                                        Qty : {item.quantity}
                                    </p>

                                </div>

                                <h3 className="text-white">
                                    ₹{(
                                        item.price *
                                        item.quantity
                                    ).toLocaleString()}
                                </h3>

                            </div>

                        ))}

                        <div className="space-y-4">

                            <div className="flex justify-between text-white">

                                <span>Subtotal</span>

                                <span>
                                    ₹{subtotal.toLocaleString()}
                                </span>

                            </div>

                            <div className="flex justify-between text-white">

                                <span>Shipping</span>

                                <span>FREE</span>

                            </div>

                            <div className="flex justify-between text-white">

                                <span>GST (18%)</span>

                                <span>
                                    ₹{gst.toLocaleString()}
                                </span>

                            </div>

                            <hr className="border-slate-700" />

                            <div className="flex justify-between">

                                <h2 className="text-3xl font-bold text-white">
                                    Total
                                </h2>

                                <h2 className="text-4xl font-bold text-emerald-400">
                                    ₹{total.toLocaleString()}
                                </h2>

                            </div>

                        </div>

                        <button
                            onClick={continueToReview}
                            className="mt-10 w-full rounded-2xl bg-yellow-400 py-5 text-xl font-bold text-black transition hover:bg-yellow-500"
                        >
                            Continue →
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}