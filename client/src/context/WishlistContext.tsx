import {
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";

import type { ReactNode } from "react";
import api from "../services/api";

export interface WishlistItem {
    productId: number;
    name: string;
    price: number;
    image: string;
}

interface WishlistContextType {
    wishlist: WishlistItem[];
    addToWishlist: (item: WishlistItem) => Promise<void>;
    removeFromWishlist: (productId: number) => Promise<void>;
    isInWishlist: (productId: number) => boolean;
}

const WishlistContext =
    createContext<WishlistContextType | null>(null);

export function WishlistProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

    useEffect(() => {
        loadWishlist();
    }, []);

    const loadWishlist = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) return;

            const response = await api.get("/wishlist", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setWishlist(response.data.wishlist || []);
        } catch (error) {
            console.log(error);
        }
    };

    const addToWishlist = async (
        item: WishlistItem
    ) => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                return;
            }

            const response = await api.post(
                "/wishlist/add",
                item,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setWishlist(response.data.wishlist);
        } catch (error) {
            console.log(error);
        }
    };

    const removeFromWishlist = async (
        productId: number
    ) => {
        try {
            const token = localStorage.getItem("token");

            const response = await api.delete(
                `/wishlist/${productId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setWishlist(response.data.wishlist);
        } catch (error) {
            console.log(error);
        }
    };

    const isInWishlist = (
        productId: number
    ) => {
        return wishlist.some(
            (item) => item.productId === productId
        );
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);

    if (!context) {
        throw new Error(
            "useWishlist must be used inside WishlistProvider"
        );
    }

    return context;
}