const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        items: [
            {
                productId: Number,
                name: String,
                price: Number,
                image: String,
                quantity: Number,
            },
        ],

        shippingAddress: {
            fullName: String,
            phone: String,
            address: String,
            city: String,
            state: String,
            pincode: String,
        },

        totalPrice: {
            type: Number,
            required: true,
        },

        // Payment Method
        paymentMethod: {
            type: String,
            default: "Cash on Delivery",
        },

        // Razorpay Payment ID
        paymentId: {
            type: String,
            default: "",
        },

        // Order Status
        orderStatus: {
            type: String,
            default: "Pending",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Order", orderSchema);