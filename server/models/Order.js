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

        paymentMethod: {
            type: String,
            default: "Cash on Delivery",
        },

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