export default function TopProducts() {

    const products = [
        {
            name: "PlayStation 5",
            sales: 185,
        },
        {
            name: "iPhone 16 Pro",
            sales: 152,
        },
        {
            name: "MacBook Air M4",
            sales: 131,
        },
        {
            name: "Samsung S25 Ultra",
            sales: 109,
        },
        {
            name: "Sony WH-1000XM6",
            sales: 94,
        },
    ];

    return (

        <div className="bg-[#141414] border border-red-900 rounded-3xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold text-white mb-6">
                🔥 Top Products
            </h2>

            <div className="space-y-5">

                {products.map((product, index) => (

                    <div
                        key={index}
                        className="flex justify-between items-center border-b border-slate-800 pb-3"
                    >

                        <div>

                            <h3 className="text-white font-semibold">
                                {product.name}
                            </h3>

                            <p className="text-slate-400 text-sm">
                                Best Seller
                            </p>

                        </div>

                        <span className="bg-red-600 px-3 py-1 rounded-full text-white font-bold">
                            {product.sales}
                        </span>

                    </div>

                ))}

            </div>

        </div>

    );

}