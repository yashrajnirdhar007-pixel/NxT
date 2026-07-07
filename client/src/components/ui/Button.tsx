import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
}

export default function Button({ children }: ButtonProps) {
    return (
        <button className="px-5 py-2 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition">
            {children}
        </button>
    );
}