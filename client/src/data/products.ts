// ===================== MACBOOK =====================
import macbook1 from "../components/products/macbook/1.png";
import macbook2 from "../components/products/macbook/2.png";
import macbook3 from "../components/products/macbook/3.png";
import macbook4 from "../components/products/macbook/4.png";

// ===================== DELL =====================
import dell1 from "../components/products/dell-g15/1.png";
import dell2 from "../components/products/dell-g15/2.png";
import dell3 from "../components/products/dell-g15/3.png";
import dell4 from "../components/products/dell-g15/4.png";

// ===================== SAMSUNG =====================
import samsung1 from "../components/products/samsung-a35/1.png";
import samsung2 from "../components/products/samsung-a35/2.png";

// ===================== IPHONE =====================
import iphone1 from "../components/products/iphone16/1.png";
import iphone2 from "../components/products/iphone16/2.png";

// ===================== SONY =====================
import sony1 from "../components/products/sony/1.png";
import sony2 from "../components/products/sony/2.png";
import sony3 from "../components/products/sony/3.png";

// ===================== WATCH =====================
import watch1 from "../components/products/watch/1.png";
import watch2 from "../components/products/watch/2.png";
import watch3 from "../components/products/watch/3.png";
import watch4 from "../components/products/watch/4.png";

// ===================== PS5 =====================
import ps51 from "../components/products/ps5/1.png";
import ps52 from "../components/products/ps5/2.png";
import ps53 from "../components/products/ps5/3.png";

// ===================== CANON =====================
import canon1 from "../components/products/canon/1.png";
import canon2 from "../components/products/canon/2.png";
import canon3 from "../components/products/canon/3.png";

export interface Product {
    id: number;
    name: string;
    price: number;
    rating: number;
    image: string;
    images: string[];
    category: string;
    brand: string;
    description: string;
    features: string[];
}

export const products: Product[] = [

    {
        id: 1,
        name: "MacBook Pro",
        price: 149999,
        rating: 4.9,

        image: macbook1,

        images: [
            macbook1,
            macbook2,
            macbook3,
            macbook4,
        ],

        category: "Laptop",
        brand: "Apple",

        description:
            "Powerful Apple laptop designed for developers, creators, and professionals.",

        features: [
            "Apple M4 Chip",
            "16GB Unified Memory",
            "512GB SSD Storage",
            "Liquid Retina XDR Display",
            "Up to 18 Hours Battery",
        ],
    },

    {
        id: 2,
        name: "Dell G15",
        price: 89999,
        rating: 4.9,

        image: dell1,

        images: [
            dell1,
            dell2,
            dell3,
            dell4,
        ],

        category: "Laptop",
        brand: "Dell",

        description:
            "Powerful gaming laptop built for high performance, programming, and content creation.",

        features: [
            "13th Gen Intel Core i7",
            "NVIDIA RTX 4060 Graphics",
            "16GB DDR5 RAM",
            "512GB SSD",
            "165Hz Full HD Display",
        ],
    },

    {
        id: 3,
        name: "Samsung Galaxy A35",
        price: 35000,
        rating: 4.8,

        image: samsung1,

        images: [
            samsung1,
            samsung2,
        ],

        category: "Mobile",
        brand: "Samsung",

        description:
            "Latest Samsung smartphone with excellent display, camera, and battery life.",

        features: [
            "6.6-inch Super AMOLED Display",
            "120Hz Refresh Rate",
            "50MP Triple Camera",
            "5000mAh Battery",
            "256GB Expandable Storage",
        ],
    },

    {
        id: 4,
        name: "iPhone 16",
        price: 89999,
        rating: 4.8,

        image: iphone1,

        images: [
            iphone1,
            iphone2,
        ],

        category: "Mobile",
        brand: "Apple",

        description:
            "Latest Apple iPhone with powerful A18 chip and advanced camera system.",

        features: [
            "A18 Bionic Chip",
            "48MP Camera",
            "Dynamic Island",
            "Super Retina XDR Display",
            "USB-C Charging",
        ],
    },
    {
        id: 5,
        name: "Sony WH-1000XM5",
        price: 19999,
        rating: 4.7,

        image: sony1,

        images: [
            sony1,
            sony2,
            sony3,
        ],

        category: "Audio",
        brand: "Sony",

        description:
            "Premium wireless noise-cancelling headphones with immersive sound quality.",

        features: [
            "Industry-leading Noise Cancellation",
            "Bluetooth 5.3",
            "40 Hours Battery",
            "Fast Charging",
            "Hi-Res Audio",
        ],
    },

    {
        id: 6,
        name: "Apple Watch Series 10",
        price: 39999,
        rating: 4.8,

        image: watch1,

        images: [
            watch1,
            watch2,
            watch3,
            watch4,
        ],

        category: "Watch",
        brand: "Apple",

        description:
            "Advanced smartwatch with health monitoring and fitness tracking features.",

        features: [
            "Heart Rate Monitor",
            "Blood Oxygen Sensor",
            "GPS",
            "Water Resistant",
            "Sleep Tracking",
        ],
    },

    {
        id: 7,
        name: "PlayStation 5",
        price: 54999,
        rating: 4.9,

        image: ps51,

        images: [
            ps51,
            ps52,
            ps53,
        ],

        category: "Gaming",
        brand: "Sony",

        description:
            "Sony's next-generation gaming console with lightning-fast SSD and stunning graphics.",

        features: [
            "Ultra HD Gaming",
            "Ray Tracing",
            "825GB SSD",
            "DualSense Wireless Controller",
            "4K Gaming",
        ],
    },

    {
        id: 8,
        name: "Canon EOS 1500D",
        price: 69999,
        rating: 4.8,

        image: canon1,

        images: [
            canon1,
            canon2,
            canon3,
        ],

        category: "Camera",
        brand: "Canon",

        description:
            "Professional DSLR camera delivering exceptional photo and video quality.",

        features: [
            "24.1MP APS-C Sensor",
            "Full HD Video Recording",
            "Wi-Fi Connectivity",
            "Optical Viewfinder",
            "Image Stabilization",
        ],
    },

];