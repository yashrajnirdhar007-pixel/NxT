import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
    const { cart } = useCart();

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#020817]/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                <Logo />

                <nav className="hidden lg:flex items-center gap-8 font-medium">

                    <Link
                        to="/"
                        className="text-emerald-400 hover:text-emerald-300"
                    >
                        Home
                    </Link>

                    <Link
                        to="/products"
                        className="text-slate-300 hover:text-white"
                    >
                        Products
                    </Link>

                    <Link
                        to="/wishlist"
                        className="text-slate-300 hover:text-white"
                    >
                        Wishlist
                    </Link>

                    <Link
                        to="/cart"
                        className="text-slate-300 hover:text-white"
                    >
                        Cart ({cart.length})
                    </Link>

                </nav>

                <Link
                    to="/login"
                    className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-600"
                >
                    Login
                </Link>

            </div>
        </header>
    );
}