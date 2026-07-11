import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
    { name: "Delivered", value: 58 },
    { name: "Pending", value: 28 },
    { name: "Cancelled", value: 14 },
];

const COLORS = [
    "#22c55e",
    "#eab308",
    "#ef4444",
];

export default function OrderStatus() {

    return (

        <div className="bg-[#141414] rounded-3xl border border-red-900 p-6">

            <h2 className="text-2xl font-bold text-white mb-6">
                Order Status
            </h2>

            <div className="h-80">

                <ResponsiveContainer>

                    <PieChart>

                        <Pie
                            data={data}
                            dataKey="value"
                            outerRadius={90}
                            label
                        >

                            {data.map((_, index) => (

                                <Cell
                                    key={index}
                                    fill={COLORS[index]}
                                />

                            ))}

                        </Pie>

                        <Tooltip />

                    </PieChart>

                </ResponsiveContainer>

            </div>

        </div>

    );

}