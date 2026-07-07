import logo from "../../assets/images/nxt-logo.png";

export default function Logo() {
    return (
        <a href="#" className="flex items-center gap-4">
            <img
                src={logo}
                alt="NxT Logo"
                className="h-30 w-30 object-contain"
            />

            <div>
                <h1 className="text-4xl font-bold text-white tracking-wide">
                    NxT
                </h1>

                <p className="text-sm text-slate-400">
                    Smart Shopping
                </p>
            </div>
        </a>
    );
}