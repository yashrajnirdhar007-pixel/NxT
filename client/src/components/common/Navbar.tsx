import { Link } from "react-router-dom";
import Logo from "./Logo";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
    const { cart } = useCart();
    const { wishlist } = useWishlist();
    const { user, logout } = useAuth();

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#020817]/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                <Logo />

                <nav className="hidden lg:flex items-center gap-8 font-medium">

                    <Link to="/" className="text-emerald-400 hover:text-emerald-300">
                        Home
                    </Link>

                    <Link to="/products" className="text-slate-300 hover:text-white">
                        Products
                    </Link>

                    <Link to="/wishlist" className="text-slate-300 hover:text-white">
                        ❤️ Wishlist ({wishlist.length})
                    </Link>

                    <Link to="/cart" className="text-slate-300 hover:text-white">
                        🛒 Cart ({cart.length})
                    </Link>

                </nav>

                {user ? (
                    <div className="flex items-center gap-4">

                        <span className="font-semibold text-white">
                            👋 {user.name}
                        </span>

                        <button
                            onClick={logout}
                            className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
                        >
                            Logout
                        </button>

                    </div>
                ) : (
                    <Link
                        to="/login"
                        className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white hover:bg-emerald-600"
                    >
                        Login
                    </Link>
                )}

            </div>
        </header>
    );
}