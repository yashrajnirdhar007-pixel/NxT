import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";

export default function OrderSuccessPage() {
    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="flex min-h-[80vh] items-center justify-center px-6">

                <div className="w-full max-w-2xl rounded-3xl bg-slate-900 p-12 text-center shadow-2xl">

                    <div className="mb-6 text-7xl">
                        ✅
                    </div>

                    <h1 className="mb-4 text-5xl font-bold text-white">
                        Thank You!
                    </h1>

                    <p className="text-xl text-slate-300">
                        Your order has been placed successfully.
                    </p>

                    <div className="mt-10 rounded-2xl bg-slate-800 p-6">

                        <p className="text-slate-400">
                            Order Status
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-emerald-400">
                            Confirmed
                        </h2>

                        <p className="mt-6 text-slate-400">
                            Estimated Delivery
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-white">
                            3 - 5 Business Days
                        </h2>

                    </div>

                    <div className="mt-10 flex gap-4">

                        <Link
                            to="/products"
                            className="flex-1 rounded-xl bg-emerald-500 py-4 text-center text-lg font-bold text-white hover:bg-emerald-600"
                        >
                            Continue Shopping
                        </Link>

                        <Link
                            to="/orders"
                            className="flex-1 rounded-xl bg-slate-700 py-4 text-center text-lg font-bold text-white hover:bg-slate-600"
                        >
                            View My Orders
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}