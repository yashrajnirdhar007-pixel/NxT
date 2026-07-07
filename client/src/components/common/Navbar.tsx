import Logo from "./Logo";
import Container from "../ui/Container";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#020817]/90 backdrop-blur-xl">
            <Container>
                <div className="flex items-center justify-between py-6">

                    <Logo />

                    <nav className="hidden lg:flex items-center gap-10 font-medium">

                        <a
                            href="#"
                            className="text-emerald-400 border border-emerald-400 rounded-lg px-3 py-1"
                        >
                            Home
                        </a>

                        <a
                            href="#"
                            className="text-slate-300 hover:text-white transition"
                        >
                            Products
                        </a>

                        <a
                            href="#"
                            className="text-slate-300 hover:text-white transition"
                        >
                            Categories
                        </a>

                        <a
                            href="#"
                            className="text-slate-300 hover:text-white transition"
                        >
                            Deals
                        </a>

                        <a
                            href="#"
                            className="text-slate-300 hover:text-white transition"
                        >
                            About
                        </a>

                    </nav>

                    <button className="rounded-xl bg-emerald-500 px-7 py-3 font-semibold text-white transition-all duration-300 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30">
                        Login
                    </button>

                </div>
            </Container>
        </header>
    );
}