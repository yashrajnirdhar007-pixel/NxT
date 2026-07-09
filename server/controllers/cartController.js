const User = require("../models/User");

// Add Product to Cart
const addToCart = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        const { productId, name, price, image } = req.body;

        const existingItem = user.cart.find(
            (item) => item.productId === productId
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            user.cart.push({
                productId,
                name,
                price,
                image,
                quantity: 1,
            });
        }

        await user.save();

        res.json({
            success: true,
            cart: user.cart,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

// Get Cart
// Get Cart
const getCart = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            cart: user.cart,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

// Remove Product
const removeFromCart = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        user.cart = user.cart.filter(
            (item) => item.productId != req.params.productId
        );

        await user.save();

        res.json({
            success: true,
            cart: user.cart,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

module.exports = {
    addToCart,
    getCart,
    removeFromCart,
};