interface Props {
    title: string;
    value: string;
    icon: React.ReactNode;
    color: string;
}

export default function DashboardCard({
    title,
    value,
    icon,
    color,
}: Props) {

    return (

        <div
            className={`rounded-3xl p-7 bg-[#141414]
            border border-red-900 hover:scale-105
            duration-300 shadow-xl`}
        >

            <div className="flex justify-between">

                <div>

                    <p className="text-slate-400">

                        {title}

                    </p>

                    <h2 className="mt-3 text-4xl font-bold">

                        {value}

                    </h2>

                </div>

                <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${color}`}
                >

                    {icon}

                </div>

            </div>

        </div>

    );

}