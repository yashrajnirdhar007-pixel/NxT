import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import { useCart } from "../context/CartContext";
import api from "../services/api";

export default function CheckoutPage() {
    const navigate = useNavigate();

    const { cart } = useCart();

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const placeOrder = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await api.post(
                "/orders",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (response.data.success) {
                alert("Order Placed Successfully 🎉");
                navigate("/orders");
            }
        } catch (error) {
            console.log(error);
            alert("Failed to place order");
        }
    };

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="mx-auto max-w-5xl px-6 py-16">

                <h1 className="mb-10 text-5xl font-bold text-white">
                    Checkout
                </h1>

                <div className="grid gap-12 lg:grid-cols-2">

                    {/* Shipping Form */}

                    <div className="rounded-3xl bg-slate-900 p-8">

                        <h2 className="mb-6 text-3xl font-bold text-white">
                            Shipping Address
                        </h2>

                        {[
                            "fullName",
                            "phone",
                            "address",
                            "city",
                            "state",
                            "pincode",
                        ].map((field) => (
                            <input
                                key={field}
                                type="text"
                                name={field}
                                placeholder={field}
                                value={
                                    formData[
                                    field as keyof typeof formData
                                    ]
                                }
                                onChange={handleChange}
                                className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none"
                            />
                        ))}

                    </div>

                    {/* Order Summary */}

                    <div className="rounded-3xl bg-slate-900 p-8">

                        <h2 className="mb-6 text-3xl font-bold text-white">
                            Order Summary
                        </h2>

                        {cart.map((item) => (
                            <div
                                key={item.productId}
                                className="mb-4 flex justify-between text-white"
                            >
                                <span>
                                    {item.name} × {item.quantity}
                                </span>

                                <span>
                                    ₹
                                    {(
                                        item.price *
                                        item.quantity
                                    ).toLocaleString()}
                                </span>
                            </div>
                        ))}

                        <hr className="my-6 border-slate-700" />

                        <div className="flex justify-between text-2xl font-bold text-emerald-400">

                            <span>Total</span>

                            <span>
                                ₹{total.toLocaleString()}
                            </span>

                        </div>

                        <button
                            onClick={placeOrder}
                            className="mt-8 w-full rounded-xl bg-emerald-500 py-4 text-xl font-bold text-white hover:bg-emerald-600"
                        >
                            Place Order
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}