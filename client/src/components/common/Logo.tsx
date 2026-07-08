import logo from "../../assets/images/nxt-logo.png";

export default function Logo() {
    return (
        <a href="#" className="flex items-center gap-4">
            <img
                src={logo}
                alt="NxT Logo"
                className="h-16 w-16 object-contain"
            />

            <div>
                <h1 className="text-4xl font-bold text-white">
                    NxT
                </h1>

                <p className="text-slate-400">
                    Smart Shopping
                </p>
            </div>
        </a>
    );
}