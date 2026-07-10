import { useState } from "react";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubscribe = () => {
        if (email.trim() === "") {
            setMessage("❌ Please enter your email.");
            return;
        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            setMessage("❌ Please enter a valid email address.");
            return;
        }

        // Save temporarily
        const subscribers = JSON.parse(
            localStorage.getItem("newsletter") || "[]"
        );

        if (subscribers.includes(email)) {
            setMessage("⚠️ You are already subscribed.");
            return;
        }

        subscribers.push(email);

        localStorage.setItem(
            "newsletter",
            JSON.stringify(subscribers)
        );

        setMessage("✅ Thank you for subscribing!");

        setEmail("");
    };

    return (
        <section className="bg-[#020817] py-24">
            <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-emerald-500 to-cyan-500 p-12 text-center">

                <h2 className="text-5xl font-bold text-white">
                    Stay Updated
                </h2>

                <p className="mt-6 text-lg text-white/90">
                    Subscribe to receive the latest products,
                    exclusive offers, discounts and technology news.
                </p>

                <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-4 md:flex-row">

                    <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        placeholder="Enter your email address"
                        className="flex-1 rounded-xl px-6 py-4 text-lg outline-none"
                    />

                    <button
                        onClick={handleSubscribe}
                        className="rounded-xl bg-black px-8 py-4 font-bold text-white transition hover:bg-slate-900"
                    >
                        Subscribe
                    </button>

                </div>

                {message && (
                    <p className="mt-6 text-lg font-semibold text-white">
                        {message}
                    </p>
                )}

            </div>
        </section>
    );
}