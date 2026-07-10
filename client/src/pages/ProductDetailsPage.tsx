import { useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetailsPage() {
    const { id } = useParams();

    const { addToCart } = useCart();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#020817] text-4xl text-white">
                Product Not Found
            </div>
        );
    }

    const [selectedImage, setSelectedImage] = useState(
        product.images[0]
    );

    return (
        <div className="min-h-screen bg-[#020817]">

            <Navbar />

            <div className="mx-auto max-w-7xl px-6 py-20">

                <div className="grid gap-16 lg:grid-cols-2">

                    {/* Images */}

                    <div>

                        <div className="flex h-[550px] items-center justify-center rounded-3xl bg-slate-900">

                            <img
                                src={selectedImage}
                                alt={product.name}
                                className="max-h-full max-w-full object-contain p-10"
                            />

                        </div>

                        <div className="mt-6 flex gap-4">

                            {product.images.map((img, index) => (

                                <button
                                    key={index}
                                    onClick={() =>
                                        setSelectedImage(img)
                                    }
                                    className={`overflow-hidden rounded-xl border-2 ${selectedImage === img
                                            ? "border-emerald-500"
                                            : "border-slate-700"
                                        }`}
                                >

                                    <img
                                        src={img}
                                        alt=""
                                        className="h-24 w-24 object-contain bg-slate-900 p-2"
                                    />

                                </button>

                            ))}

                        </div>

                    </div>

                    {/* Details */}

                    <div>

                        <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-400">
                            {product.category}
                        </span>

                        <h1 className="mt-6 text-5xl font-bold text-white">
                            {product.name}
                        </h1>

                        <p className="mt-4 text-xl text-slate-400">
                            Brand : {product.brand}
                        </p>

                        <p className="mt-4 text-yellow-400 text-xl">
                            ⭐ {product.rating}
                        </p>

                        <h2 className="mt-8 text-5xl font-bold text-emerald-400">
                            ₹{product.price.toLocaleString()}
                        </h2>

                        <p className="mt-8 text-lg leading-8 text-slate-300">
                            {product.description}
                        </p>

                        <div className="mt-10">

                            <h2 className="mb-5 text-3xl font-bold text-white">
                                Features
                            </h2>

                            <ul className="space-y-4">

                                {product.features.map(
                                    (feature, index) => (

                                        <li
                                            key={index}
                                            className="text-lg text-slate-300"
                                        >
                                            ✅ {feature}
                                        </li>

                                    )
                                )}

                            </ul>

                        </div>

                        <button
                            onClick={() =>
                                addToCart({
                                    productId: product.id,
                                    name: product.name,
                                    image: product.image,
                                    price: product.price,
                                    quantity: 1,
                                })
                            }
                            className="mt-12 w-full rounded-2xl bg-emerald-500 py-5 text-xl font-bold text-white transition hover:bg-emerald-600"
                        >
                            🛒 Add to Cart
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}