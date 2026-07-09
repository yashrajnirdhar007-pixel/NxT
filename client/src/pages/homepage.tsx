import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Hero from "../components/home/Hero";
import AISearch from "../components/home/AISearch";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Brands from "../components/home/Brands";
import Newsletter from "../components/home/Newsletter";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[#020817]">

            <Navbar />

            <Hero />

            <AISearch />

            <Categories />

            <FeaturedProducts />

            <WhyChooseUs />

            <Brands />

            <Newsletter />

            <Footer />

        </div>
    );
}