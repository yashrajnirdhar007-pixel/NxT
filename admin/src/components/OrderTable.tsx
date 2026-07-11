export default function OrderTable() {

    const orders = [
        {
            id: "#1001",
            customer: "Rahul Sharma",
            product: "PlayStation 5",
            amount: "₹54,999",
            status: "Delivered",
        },
        {
            id: "#1002",
            customer: "Priya Singh",
            product: "iPhone 16",
            amount: "₹89,999",
            status: "Pending",
        },
        {
            id: "#1003",
            customer: "Amit Kumar",
            product: "MacBook Air",
            amount: "₹1,09,999",
            status: "Delivered",
        },
        {
            id: "#1004",
            customer: "Sneha Patil",
            product: "Samsung S25",
            amount: "₹74,999",
            status: "Cancelled",
        },
    ];

    return (

        <div className="bg-[#141414] rounded-3xl border border-red-900 p-6 shadow-xl">

            <h2 className="text-2xl font-bold text-white mb-6">
                Recent Orders
            </h2>

            <div className="overflow-x-auto">

                <table className="w-full text-left">

                    <thead>

                        <tr className="border-b border-slate-700">

                            <th className="py-3 text-slate-400">Order ID</th>

                            <th className="py-3 text-slate-400">Customer</th>

                            <th className="py-3 text-slate-400">Product</th>

                            <th className="py-3 text-slate-400">Amount</th>

                            <th className="py-3 text-slate-400">Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {orders.map((order) => (

                            <tr
                                key={order.id}
                                className="border-b border-slate-800 hover:bg-[#1c1c1c]"
                            >

                                <td className="py-4 text-white">{order.id}</td>

                                <td className="py-4 text-white">{order.customer}</td>

                                <td className="py-4 text-white">{order.product}</td>

                                <td className="py-4 text-white">{order.amount}</td>

                                <td className="py-4">

                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-semibold
                                        ${order.status === "Delivered"
                                                ? "bg-green-600 text-white"
                                                : order.status === "Pending"
                                                    ? "bg-yellow-500 text-black"
                                                    : "bg-red-600 text-white"
                                            }`}
                                    >
                                        {order.status}
                                    </span>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}