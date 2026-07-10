import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import { useCart } from "../context/CartContext";
import api from "../services/api";

export default function CheckoutPage() {
    const navigate = useNavigate();

    const {
        cart,
        clearCart,
    } = useCart();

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

        if (!formData.fullName.trim()) {
            alert("Please enter your Full Name");
            return;
        }

        if (!formData.phone.trim()) {
            alert("Please enter your Phone Number");
            return;
        }

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            alert("Phone Number must contain exactly 10 digits.");
            return;
        }

        if (!formData.address.trim()) {
            alert("Please enter your Address");
            return;
        }

        if (!formData.city.trim()) {
            alert("Please enter your City");
            return;
        }

        if (!formData.state.trim()) {
            alert("Please enter your State");
            return;
        }

        if (!/^[0-9]{6}$/.test(formData.pincode)) {
            alert("Pincode must contain exactly 6 digits.");
            return;
        }

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        try {

            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first.");
                return;
            }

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

                clearCart();

                navigate("/order-success");

            }

        } catch (error) {
            console.log(error);
            alert("Failed to place order.");
        }
    };

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="mx-auto max-w-6xl px-6 py-16">

                <h1 className="mb-10 text-center text-5xl font-bold text-white">
                    Checkout
                </h1>

                <div className="grid gap-10 lg:grid-cols-2">

                    {/* Shipping Address */}

                    <div className="rounded-3xl bg-slate-900 p-8">

                        <h2 className="mb-8 text-3xl font-bold text-white">
                            Shipping Address
                        </h2>

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="text"
                            name="address"
                            placeholder="Full Address"
                            value={formData.address}
                            onChange={handleChange}
                            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={formData.city}
                            onChange={handleChange}
                            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="text"
                            name="state"
                            placeholder="State"
                            value={formData.state}
                            onChange={handleChange}
                            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="text"
                            name="pincode"
                            placeholder="Pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                    </div>

                    {/* Order Summary */}

                    <div className="rounded-3xl bg-slate-900 p-8">

                        <h2 className="mb-8 text-3xl font-bold text-white">
                            Order Summary
                        </h2>

                        {cart.map((item) => (

                            <div
                                key={item.productId}
                                className="mb-5 flex items-center justify-between border-b border-slate-700 pb-4"
                            >

                                <div>

                                    <h3 className="text-xl font-semibold text-white">
                                        {item.name}
                                    </h3>

                                    <p className="text-slate-400">
                                        Quantity : {item.quantity}
                                    </p>

                                </div>

                                <h3 className="text-xl font-bold text-white">
                                    ₹{(
                                        item.price *
                                        item.quantity
                                    ).toLocaleString()}
                                </h3>

                            </div>

                        ))}

                        <div className="mt-8 flex items-center justify-between">

                            <h2 className="text-3xl font-bold text-white">
                                Total
                            </h2>

                            <h2 className="text-4xl font-bold text-emerald-400">
                                ₹{total.toLocaleString()}
                            </h2>

                        </div>

                        <button
                            onClick={placeOrder}
                            className="mt-10 w-full rounded-2xl bg-emerald-500 py-4 text-xl font-bold text-white transition hover:bg-emerald-600"
                        >
                            Place Order
                        </button>

                    </div>

                </div>

            </div>
        </div>
    );
}