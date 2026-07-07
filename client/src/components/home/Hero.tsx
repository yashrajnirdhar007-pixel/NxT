export default function Hero() {
    return (
        <section className="min-h-[90vh] flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">

                {/* Left */}

                <div>

                    <span className="inline-block rounded-full border border-emerald-500 px-4 py-2 text-emerald-400 mb-6">
                        🚀 AI Powered Shopping
                    </span>

                    <h1 className="text-6xl font-extrabold leading-tight text-white">
                        Shop
                        <span className="text-emerald-400"> Smarter</span>
                        <br />
                        With AI
                    </h1>

                    <p className="mt-8 text-slate-400 text-xl leading-8 max-w-xl">
                        Compare prices, discover amazing deals and get AI-powered
                        recommendations for the perfect shopping experience.
                    </p>

                    <div className="mt-10 flex gap-5">

                        <button className="rounded-xl bg-emerald-500 px-8 py-4 font-semibold text-white hover:bg-emerald-600 transition">
                            Start Shopping
                        </button>

                        <button className="rounded-xl border border-slate-700 px-8 py-4 text-white hover:bg-slate-800 transition">
                            Explore
                        </button>

                    </div>

                </div>

                {/* Right */}

                <div className="flex justify-center">

                    <div className="h-[450px] w-[450px] rounded-full bg-emerald-500/20 blur-3xl absolute"></div>

                    <div className="relative rounded-3xl border border-slate-700 bg-slate-900 p-10 shadow-2xl">

                        <div className="text-8xl text-center">
                            🛒
                        </div>

                        <h3 className="mt-6 text-center text-3xl font-bold text-white">
                            AI Shopping
                        </h3>

                        <p className="mt-4 text-center text-slate-400">
                            Personalized recommendations
                        </p>

                    </div>

                </div>

            </div>
        </section>
    );
}