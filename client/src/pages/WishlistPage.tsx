import Navbar from "../components/common/Navbar";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function WishlistPage() {
    const { wishlist, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="mx-auto max-w-6xl px-6 py-16">

                <h1 className="mb-10 text-5xl font-bold text-white">
                    ❤️ My Wishlist
                </h1>

                {wishlist.length === 0 ? (
                    <div className="rounded-3xl bg-slate-900 p-12 text-center">
                        <h2 className="text-3xl font-bold text-white">
                            Your Wishlist is Empty
                        </h2>

                        <p className="mt-4 text-slate-400">
                            Save products you love and they'll appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">

                        {wishlist.map((item) => (

                            <div
                                key={item.productId}
                                className="flex items-center justify-between rounded-3xl bg-slate-900 p-6"
                            >

                                <div className="flex items-center gap-6">

                                    <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl bg-slate-800">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-contain p-2"
                                            onError={(e) => {
                                                e.currentTarget.src =
                                                    "https://placehold.co/150x150?text=No+Image";
                                            }}
                                        />

                                    </div>

                                    <div>

                                        <h2 className="text-2xl font-bold text-white">
                                            {item.name}
                                        </h2>

                                        <p className="mt-2 text-emerald-400 text-xl">
                                            ₹{item.price.toLocaleString()}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex gap-4">

                                    <button
                                        onClick={() =>
                                            addToCart({
                                                productId: item.productId,
                                                name: item.name,
                                                image: item.image,
                                                price: item.price,
                                                quantity: 1,
                                            })
                                        }
                                        className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-600"
                                    >
                                        🛒 Add to Cart
                                    </button>

                                    <button
                                        onClick={() =>
                                            removeFromWishlist(item.productId)
                                        }
                                        className="rounded-xl bg-red-500 px-6 py-3 font-semibold text-white transition hover:bg-red-600"
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}