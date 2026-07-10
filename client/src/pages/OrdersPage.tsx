import { useEffect, useState } from "react";
import Navbar from "../components/common/Navbar";
import api from "../services/api";

interface Order {
    _id: string;
    totalPrice: number;
    orderStatus: string;
    createdAt: string;
    items: {
        productId: number;
        name: string;
        price: number;
        quantity: number;
        image: string;
    }[];
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await api.get("/orders", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setOrders(response.data.orders);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="mx-auto max-w-6xl px-6 py-16">

                <h1 className="mb-10 text-5xl font-bold text-white">
                    My Orders
                </h1>

                {orders.length === 0 ? (
                    <div className="rounded-3xl bg-slate-900 p-12 text-center">
                        <h2 className="text-3xl font-bold text-white">
                            No Orders Yet
                        </h2>

                        <p className="mt-4 text-slate-400">
                            Place your first order.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-8">

                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="rounded-3xl bg-slate-900 p-8"
                            >

                                <div className="mb-6 flex justify-between">

                                    <div>

                                        <h2 className="text-2xl font-bold text-white">
                                            Order ID
                                        </h2>

                                        <p className="text-slate-400">
                                            {order._id}
                                        </p>

                                    </div>

                                    <div className="text-right">

                                        <p className="text-emerald-400 text-xl font-bold">
                                            ₹{order.totalPrice.toLocaleString()}
                                        </p>

                                        <p className="text-yellow-400">
                                            {order.orderStatus}
                                        </p>

                                    </div>

                                </div>

                                {order.items.map((item) => (
                                    <div
                                        key={item.productId}
                                        className="mb-4 flex justify-between border-b border-slate-800 pb-4"
                                    >
                                        <div className="text-white">

                                            <h3>{item.name}</h3>

                                            <p className="text-slate-400">
                                                Qty : {item.quantity}
                                            </p>

                                        </div>

                                        <p className="text-white">
                                            ₹
                                            {(
                                                item.price *
                                                item.quantity
                                            ).toLocaleString()}
                                        </p>

                                    </div>
                                ))}

                                <p className="mt-6 text-slate-500">
                                    Ordered on{" "}
                                    {new Date(
                                        order.createdAt
                                    ).toLocaleDateString()}
                                </p>

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}