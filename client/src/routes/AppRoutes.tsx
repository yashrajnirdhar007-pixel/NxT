import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import CartPage from "../pages/CartPage";
import WishlistPage from "../pages/WishlistPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import CheckoutPage from "../pages/CheckoutPage";
import OrdersPage from "../pages/OrdersPage";
import OrderSuccessPage from "../pages/OrderSuccessPage";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Home */}
                <Route
                    path="/"
                    element={<HomePage />}
                />

                {/* Products */}
                <Route
                    path="/products"
                    element={<ProductsPage />}
                />

                <Route
                    path="/product/:id"
                    element={<ProductDetailsPage />}
                />

                {/* Cart */}
                <Route
                    path="/cart"
                    element={<CartPage />}
                />

                {/* Wishlist */}
                <Route
                    path="/wishlist"
                    element={<WishlistPage />}
                />

                {/* Login */}
                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                {/* Register */}
                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                {/* Checkout */}
                <Route
                    path="/checkout"
                    element={<CheckoutPage />}
                />

                {/* Orders */}
                <Route
                    path="/orders"
                    element={<OrdersPage />}
                />

                {/* Order Success */}
                <Route
                    path="/order-success"
                    element={<OrderSuccessPage />}
                />

            </Routes>
        </BrowserRouter>
    );
}