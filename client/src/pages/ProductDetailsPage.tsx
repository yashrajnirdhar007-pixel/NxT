import { useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { products } from "../data/products";

export default function ProductDetailsPage() {
    const { id } = useParams();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <div className="min-h-screen bg-[#020817] text-white flex items-center justify-center">
                Product not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:grid-cols-2">

                <div className="flex h-[450px] items-center justify-center rounded-3xl bg-slate-900 text-9xl">
                    {product.image}
                </div>

                <div>

                    <h1 className="text-5xl font-bold text-white">
                        {product.name}
                    </h1>

                    <p className="mt-5 text-yellow-400">
                        ⭐ {product.rating}
                    </p>

                    <h2 className="mt-8 text-4xl font-bold text-emerald-400">
                        {product.price}
                    </h2>

                    <p className="mt-8 leading-8 text-slate-400">
                        Premium quality product selected by NxT AI.
                        Fast delivery, secure payment and easy returns.
                    </p>

                    <button className="mt-10 rounded-xl bg-emerald-500 px-10 py-4 font-semibold text-white hover:bg-emerald-600">
                        Add to Cart
                    </button>

                </div>

            </div>
        </div>
    );
}