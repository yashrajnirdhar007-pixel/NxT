import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

type ProductProps = {
    id: number;
    image: string;
    name: string;
    price: number;
    rating: number;
    category?: string;
};

export default function ProductCard({
    id,
    image,
    name,
    price,
    rating,
    category,
}: ProductProps) {
    const { addToCart } = useCart();

    const {
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
    } = useWishlist();

    const wishlisted = isInWishlist(id);

    console.log("Product:", name);
    console.log("Image:", image);

    return (
        <div className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/20">

            <Link to={`/product/${id}`}>
                <div className="relative flex h-64 items-center justify-center overflow-hidden bg-slate-800">

                    <img
                        src={image}
                        alt={name}
                        className="h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105"
                        onLoad={() => console.log("✅ Loaded:", image)}
                        onError={(e) => {
                            console.log("❌ Failed:", image);

                            e.currentTarget.src =
                                "https://placehold.co/500x500?text=Image+Missing";
                        }}
                    />

                </div>
            </Link>

            <div className="p-6">

                <div className="mb-4 flex items-center justify-between">

                    <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-sm font-semibold text-yellow-400">
                        ⭐ {rating}
                    </span>

                    <button
                        onClick={() => {
                            if (wishlisted) {
                                removeFromWishlist(id);
                            } else {
                                addToWishlist({
                                    productId: id,
                                    name,
                                    image,
                                    price,
                                });
                            }
                        }}
                    >
                        {wishlisted ? (
                            <FaHeart className="text-2xl text-red-500" />
                        ) : (
                            <FiHeart className="text-2xl text-slate-400 hover:text-red-500" />
                        )}
                    </button>

                </div>

                <Link to={`/product/${id}`}>
                    <h2 className="text-2xl font-bold text-white">
                        {name}
                    </h2>

                    {category && (
                        <p className="mt-2 text-slate-400">
                            {category}
                        </p>
                    )}

                    <p className="mt-5 text-3xl font-bold text-emerald-400">
                        ₹{price.toLocaleString()}
                    </p>
                </Link>

                <button
                    onClick={() =>
                        addToCart({
                            productId: id,
                            name,
                            image,
                            price,
                            quantity: 1,
                        })
                    }
                    className="mt-6 w-full rounded-xl bg-emerald-500 py-4 text-lg font-bold text-white transition hover:bg-emerald-600"
                >
                    🛒 Add to Cart
                </button>

            </div>

        </div>
    );
}