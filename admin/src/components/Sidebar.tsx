import {
    FaHome,
    FaBoxOpen,
    FaShoppingCart,
    FaUsers,
    FaList,
    FaCog,
    //FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar() {

    const menus = [
        { name: "Dashboard", icon: <FaHome /> },
        { name: "Products", icon: <FaBoxOpen /> },
        { name: "Orders", icon: <FaShoppingCart /> },
        { name: "Users", icon: <FaUsers /> },
        { name: "Categories", icon: <FaList /> },
        { name: "Settings", icon: <FaCog /> },
    ];

    return (

        <aside className="w-72 min-h-screen bg-black border-r border-red-900 flex flex-col">

            {/* Logo */}

            <div className="p-8">

                <h1 className="text-4xl font-extrabold">

                    <span className="text-white">Nx</span>

                    <span className="text-red-500">T</span>

                </h1>

                <p className="text-slate-400 mt-1">
                    Admin Panel
                </p>

            </div>

            {/* Menu */}

            <div className="flex-1 px-4">

                {menus.map((item) => (

                    <button
                        key={item.name}
                        className="w-full flex items-center gap-4 px-5 py-4 mb-3 rounded-xl text-white hover:bg-red-600 duration-300"
                    >

                        <span className="text-xl">

                            {item.icon}

                        </span>

                        <span className="font-semibold">

                            {item.name}

                        </span>

                    </button>

                ))}

            </div>

            {/* Logout */}

            <div className="p-5">

                <button
                    className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold text-white duration-300"
                >
                    Logout
                </button>

            </div>

        </aside>

    );
}