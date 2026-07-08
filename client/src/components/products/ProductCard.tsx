import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

type ProductProps = {
    id: number;
    image: string;
    name: string;
    price: number;
    rating: number;
};

export default function ProductCard({
    id,
    image,
    name,
    price,
    rating,
}: ProductProps) {
    const { addToCart } = useCart();

    return (
        <div className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/20">

            <Link to={`/product/${id}`}>
                <div className="mb-6 flex h-48 items-center justify-center rounded-2xl bg-slate-800 text-7xl transition duration-300 group-hover:scale-105">
                    {image}
                </div>

                <h2 className="text-center text-2xl font-bold text-white">
                    {name}
                </h2>

                <p className="mt-3 text-center text-xl font-semibold text-emerald-400">
                    ₹{price.toLocaleString()}
                </p>

                <p className="mt-2 text-center text-yellow-400">
                    ⭐ {rating}
                </p>
            </Link>

            <button
                onClick={() =>
                    addToCart({
                        id,
                        name,
                        image,
                        price,
                        quantity: 1,
                    })
                }
                className="mt-6 w-full rounded-xl bg-emerald-500 py-3 font-semibold text-white transition hover:bg-emerald-600"
            >
                Add to Cart
            </button>

        </div>
    );
}