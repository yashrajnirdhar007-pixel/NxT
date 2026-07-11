import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { useCart } from "../context/CartContext";
import api from "../services/api";

declare global {
    interface Window {
        Razorpay: any;
    }
}

export default function ReviewOrderPage() {

    const navigate = useNavigate();

    const { cart, clearCart } = useCart();

    const address = JSON.parse(
        localStorage.getItem("shippingAddress") || "{}"
    );

    const paymentMethod =
        localStorage.getItem("paymentMethod") ||
        "Cash on Delivery";

    const token = localStorage.getItem("token");

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const shipping = 0;

    const gst = Math.round(subtotal * 0.18);

    const total = subtotal + shipping + gst;

    // ===========================
    // Create Razorpay Order
    // ===========================

    const createRazorpayOrder = async () => {

        try {

            const response = await api.post(
                "/payment/create-order",
                {
                    amount: total,
                }
            );

            return response.data.order;

        } catch (error) {

            console.log(error);

            alert("Unable to create Razorpay Order");

            return null;

        }

    };


    // ===========================
    // Place Order
    // ===========================

    const placeOrder = async () => {

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        if (!token) {
            alert("Please login first.");
            return;
        }

        // ===========================
        // Cash On Delivery
        // ===========================

        if (paymentMethod === "Cash on Delivery") {

            try {

                const response = await api.post(
                    "/orders",
                    {
                        fullName: address.fullName,
                        phone: address.phone,
                        address: address.address,
                        city: address.city,
                        state: address.state,
                        pincode: address.pincode,
                        paymentMethod,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (response.data.success) {

                    clearCart();

                    localStorage.removeItem("shippingAddress");
                    localStorage.removeItem("paymentMethod");

                    navigate("/order-success");
                }

            } catch (error) {

                console.log(error);

                alert("Failed to place order.");

            }

            return;
        }

        // ===========================
        // Razorpay Payment
        // ===========================

        const order = await createRazorpayOrder();

        if (!order) return;

        const options = {

            key: import.meta.env.VITE_RAZORPAY_KEY_ID,

            amount: order.amount,

            currency: order.currency,

            name: "NxT Shopping",

            description: "Order Payment",

            order_id: order.id,

            handler: async (response: any) => {

                try {

                    const verify = await api.post(
                        "/payment/verify-payment",
                        {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        }
                    );

                    if (!verify.data.success) {

                        alert("Payment Verification Failed");

                        return;

                    }

                    const place = await api.post(
                        "/orders",
                        {
                            fullName: address.fullName,
                            phone: address.phone,
                            address: address.address,
                            city: address.city,
                            state: address.state,
                            pincode: address.pincode,
                            paymentMethod,
                            paymentId: response.razorpay_payment_id,
                        },
                        {
                            headers: {
                                Authorization: `Bearer ${token}`,
                            },
                        }
                    );

                    if (place.data.success) {

                        clearCart();

                        localStorage.removeItem("shippingAddress");
                        localStorage.removeItem("paymentMethod");

                        navigate("/order-success");

                    }

                } catch (error) {

                    console.log(error);

                    alert("Payment Failed");

                }

            },

            theme: {
                color: "#10B981",
            },

        };

        const razorpay = new window.Razorpay(options);

        razorpay.open();

    };

    return (
        <div className="min-h-screen bg-[#020817]">

            <Navbar />

            <div className="mx-auto max-w-7xl px-6 py-16">

                <h1 className="mb-10 text-center text-5xl font-bold text-white">
                    Review Your Order
                </h1>

                <div className="grid gap-8 lg:grid-cols-2">

                    {/* LEFT SIDE */}

                    <div className="space-y-8">

                        {/* Delivery Address */}

                        <div className="rounded-3xl bg-slate-900 p-8">

                            <div className="mb-6 flex items-center justify-between">

                                <h2 className="text-3xl font-bold text-white">
                                    Delivery Address
                                </h2>

                                <button
                                    onClick={() => navigate("/address")}
                                    className="text-emerald-400 hover:underline"
                                >
                                    Change
                                </button>

                            </div>

                            <p className="text-xl font-bold text-white">
                                {address.fullName}
                            </p>

                            <p className="mt-2 text-slate-400">
                                {address.phone}
                            </p>

                            <p className="mt-2 text-slate-400">
                                {address.address}
                            </p>

                            <p className="text-slate-400">
                                {address.city}, {address.state}
                            </p>

                            <p className="text-slate-400">
                                {address.pincode}
                            </p>

                        </div>

                        {/* Payment */}

                        <div className="rounded-3xl bg-slate-900 p-8">

                            <div className="mb-6 flex items-center justify-between">

                                <h2 className="text-3xl font-bold text-white">
                                    Payment Method
                                </h2>

                                <button
                                    onClick={() => navigate("/payment")}
                                    className="text-emerald-400 hover:underline"
                                >
                                    Change
                                </button>

                            </div>

                            <h3 className="text-2xl font-bold text-white">
                                {paymentMethod}
                            </h3>

                        </div>

                    </div>
                    {/* RIGHT SIDE */}

                    <div className="rounded-3xl bg-slate-900 p-8">

                        <h2 className="mb-8 text-3xl font-bold text-white">
                            Order Summary
                        </h2>

                        {cart.map((item) => (

                            <div
                                key={item.productId}
                                className="mb-6 flex items-center justify-between border-b border-slate-700 pb-6"
                            >

                                <div className="flex items-center gap-5">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-20 w-20 rounded-xl bg-slate-800 object-contain p-2"
                                    />

                                    <div>

                                        <h3 className="text-xl font-bold text-white">
                                            {item.name}
                                        </h3>

                                        <p className="text-slate-400">
                                            Quantity : {item.quantity}
                                        </p>

                                    </div>

                                </div>

                                <h3 className="text-xl font-bold text-white">
                                    ₹{(
                                        item.price *
                                        item.quantity
                                    ).toLocaleString()}
                                </h3>

                            </div>

                        ))}

                        <div className="space-y-4">

                            <div className="flex justify-between text-white">

                                <span>Subtotal</span>

                                <span>
                                    ₹{subtotal.toLocaleString()}
                                </span>

                            </div>

                            <div className="flex justify-between text-white">

                                <span>Shipping</span>

                                <span className="text-emerald-400">
                                    FREE
                                </span>

                            </div>

                            <div className="flex justify-between text-white">

                                <span>GST (18%)</span>

                                <span>
                                    ₹{gst.toLocaleString()}
                                </span>

                            </div>

                            <hr className="border-slate-700" />

                            <div className="flex justify-between">

                                <h2 className="text-3xl font-bold text-white">
                                    Total
                                </h2>

                                <h2 className="text-4xl font-bold text-emerald-400">
                                    ₹{total.toLocaleString()}
                                </h2>

                            </div>

                        </div>

                        <button
                            onClick={placeOrder}
                            className="mt-10 w-full rounded-2xl bg-yellow-400 py-5 text-xl font-bold text-black transition hover:bg-yellow-500"
                        >
                            🛒 Place Your Order
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}
