export default function Hero() {
    return (
        <section className="min-h-[90vh] flex items-center bg-[#020817]">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2">

                {/* Left Content */}
                <div>

                    <span className="inline-block rounded-full border border-emerald-500 px-4 py-2 text-sm font-medium text-emerald-400">
                        🚀 AI Powered Shopping
                    </span>

                    <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white lg:text-7xl">
                        Shop
                        <span className="text-emerald-400"> Smarter</span>
                        <br />
                        With AI
                    </h1>

                    <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
                        Discover the best products, compare prices instantly,
                        and receive personalized AI-powered recommendations
                        to save both time and money.
                    </p>

                    <div className="mt-10 flex gap-5">

                        <button className="rounded-xl bg-emerald-500 px-8 py-4 font-semibold text-white transition hover:bg-emerald-600">
                            Start Shopping
                        </button>

                        <button className="rounded-xl border border-slate-700 px-8 py-4 font-semibold text-white transition hover:bg-slate-800">
                            Explore
                        </button>
                        <div className="mt-10 flex gap-5">

                            <button className="rounded-xl bg-emerald-500 px-8 py-4 font-semibold text-white transition hover:bg-emerald-600">
                                Start Shopping
                            </button>

                            <button className="rounded-xl border border-slate-700 px-8 py-4 font-semibold text-white transition hover:bg-slate-800">
                                Explore
                            </button>

                        </div>

                        {/* Statistics */}

                        <div className="mt-14 flex flex-wrap gap-10">

                            <div>
                                <h3 className="text-3xl font-bold text-white">50K+</h3>
                                <p className="text-slate-400">Products</p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-white">10K+</h3>
                                <p className="text-slate-400">Happy Users</p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-white">98%</h3>
                                <p className="text-slate-400">Satisfaction</p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Right Side */}

                <div className="flex justify-center">

                    <div className="relative">

                        <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-3xl"></div>

                        <div className="relative rounded-3xl border border-slate-700 bg-slate-900 p-12 shadow-2xl">

                            <div className="text-center text-8xl">
                                🛒
                            </div>

                            <h2 className="mt-6 text-center text-3xl font-bold text-white">
                                AI Shopping
                            </h2>

                            <p className="mt-3 text-center text-slate-400">
                                Smart recommendations just for you.
                            </p>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}