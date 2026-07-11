import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";

export default function AddressPage() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        email: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        // Empty field validation
        if (
            !form.fullName.trim() ||
            !form.phone.trim() ||
            !form.email.trim() ||
            !form.address.trim() ||
            !form.city.trim() ||
            !form.state.trim() ||
            !form.pincode.trim()
        ) {
            alert("Please fill all the fields.");
            return;
        }

        // Full Name validation
        if (form.fullName.trim().length < 3) {
            alert("Please enter a valid Full Name.");
            return;
        }

        // Mobile Number validation
        if (!/^[6-9]\d{9}$/.test(form.phone)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        // Email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            alert("Please enter a valid Email Address.");
            return;
        }

        // PIN Code validation
        if (!/^\d{6}$/.test(form.pincode)) {
            alert("Please enter a valid 6-digit PIN Code.");
            return;
        }

        // Save Address
        localStorage.setItem(
            "shippingAddress",
            JSON.stringify(form)
        );

        navigate("/payment");
    };

    return (
        <div className="min-h-screen bg-[#020817]">

            <Navbar />

            <div className="mx-auto max-w-3xl px-6 py-20">

                <h1 className="mb-10 text-center text-5xl font-bold text-white">
                    Shipping Address
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl bg-slate-900 p-10 shadow-xl"
                >

                    <div className="grid gap-6">

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={form.fullName}
                            onChange={handleChange}
                            className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                            maxLength={10}
                            className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <input
                            type="text"
                            name="address"
                            placeholder="Street Address"
                            value={form.address}
                            onChange={handleChange}
                            className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <div className="grid gap-6 md:grid-cols-2">

                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                value={form.city}
                                onChange={handleChange}
                                className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                            />

                            <input
                                type="text"
                                name="state"
                                placeholder="State"
                                value={form.state}
                                onChange={handleChange}
                                className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                            />

                        </div>

                        <input
                            type="text"
                            name="pincode"
                            placeholder="PIN Code"
                            value={form.pincode}
                            onChange={handleChange}
                            maxLength={6}
                            className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        />

                        <button
                            type="submit"
                            className="mt-6 rounded-xl bg-emerald-500 py-4 text-lg font-bold text-white transition hover:bg-emerald-600"
                        >
                            Continue to Payment →
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}