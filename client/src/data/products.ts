export interface Product {
    id: number;
    name: string;
    price: number;
    rating: number;
    image: string;
    category: string;
    description: string;
    features: string[];
}

export const products: Product[] = [
    {
        id: 1,
        name: "MacBook Pro",
        price: 149999,
        rating: 4.9,
        image: "💻",
        category: "Laptop",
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
        image: "💻",
        category: "Laptop",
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
        image: "📱",
        category: "Mobile",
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
        image: "📱",
        category: "Mobile",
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
        image: "🎧",
        category: "Audio",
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
        image: "⌚",
        category: "Watch",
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
        image: "🎮",
        category: "Gaming",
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
        image: "📷",
        category: "Camera",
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