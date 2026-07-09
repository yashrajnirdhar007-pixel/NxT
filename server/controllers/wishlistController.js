const User = require("../models/User");

// Add Product to Wishlist
const addToWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        const { productId, name, price, image } = req.body;

        const existingItem = user.wishlist.find(
            (item) => item.productId === productId
        );

        if (existingItem) {
            return res.status(400).json({
                success: false,
                message: "Product already in wishlist",
            });
        }

        user.wishlist.push({
            productId,
            name,
            price,
            image,
        });

        await user.save();

        res.status(200).json({
            success: true,
            message: "Added to wishlist",
            wishlist: user.wishlist,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

// Get Wishlist
const getWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        res.status(200).json({
            success: true,
            wishlist: user.wishlist,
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
const removeFromWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        user.wishlist = user.wishlist.filter(
            (item) => item.productId != req.params.productId
        );

        await user.save();

        res.status(200).json({
            success: true,
            wishlist: user.wishlist,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist,
};