import Navbar from "../components/common/Navbar";
import Hero from "../components/home/Hero";
import AISearch from "../components/home/AISearch";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import Brands from "../components/home/Brands";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />
            <Hero />
            <AISearch />
            <Categories />
            <FeaturedProducts />
            <Brands />
        </div>
    );
}