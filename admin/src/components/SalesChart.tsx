import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 3000 },
    { month: "Mar", sales: 5000 },
    { month: "Apr", sales: 4500 },
    { month: "May", sales: 6500 },
    { month: "Jun", sales: 8000 },
];

export default function SalesChart() {
    return (
        <div className="rounded-3xl bg-[#141414] border border-red-900 p-6 shadow-xl">

            <h2 className="text-2xl font-bold text-white mb-6">
                Sales Overview
            </h2>

            <div className="h-80">

                <ResponsiveContainer width="100%" height="100%">

                    <AreaChart data={data}>

                        <XAxis dataKey="month" stroke="#aaa" />

                        <YAxis stroke="#aaa" />

                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="sales"
                            stroke="#ef4444"
                            fill="#7f1d1d"
                        />

                    </AreaChart>

                </ResponsiveContainer>

            </div>

        </div>
    );
}