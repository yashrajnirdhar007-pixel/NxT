const Order = require("../models/Order");
const User = require("../models/User");

// Place Order
const placeOrder = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        if (user.cart.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty",
            });
        }

        const {
            fullName,
            phone,
            address,
            city,
            state,
            pincode,
        } = req.body;

        const totalPrice = user.cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        const order = await Order.create({
            user: user._id,
            items: user.cart,
            shippingAddress: {
                fullName,
                phone,
                address,
                city,
                state,
                pincode,
            },
            totalPrice,
            paymentMethod: "Cash on Delivery",
        });

        // Empty the user's cart
        user.cart = [];
        await user.save();

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

// Get My Orders
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id,
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

module.exports = {
    placeOrder,
    getMyOrders,
};