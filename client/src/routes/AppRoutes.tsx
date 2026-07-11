import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import CartPage from "../pages/CartPage";
import WishlistPage from "../pages/WishlistPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

import AddressPage from "../pages/AddressPage";
import PaymentPage from "../pages/PaymentPage";
import ReviewOrderPage from "../pages/ReviewOrderPage";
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

                {/* Authentication */}
                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                {/* Amazon Checkout Flow */}

                <Route
                    path="/address"
                    element={<AddressPage />}
                />

                <Route
                    path="/payment"
                    element={<PaymentPage />}
                />

                <Route
                    path="/review-order"
                    element={<ReviewOrderPage />}
                />

                <Route
                    path="/order-success"
                    element={<OrderSuccessPage />}
                />

                {/* Orders */}

                <Route
                    path="/orders"
                    element={<OrdersPage />}
                />

            </Routes>
        </BrowserRouter>
    );
}