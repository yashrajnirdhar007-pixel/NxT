import AdminLayout from "../layouts/AdminLayout";

import DashboardCard from "../components/DashboardCard";
import SalesChart from "../components/SalesChart";
import OrderStatus from "../components/OrderStatus";
import OrderTable from "../components/OrderTable";
import TopProducts from "../components/TopProducts";

import {
    FaBoxOpen,
    FaUsers,
    FaCartShopping,
    FaIndianRupeeSign,
} from "react-icons/fa6";

export default function Dashboard() {

    return (

        <AdminLayout>

            {/* Heading */}

            <h1 className="text-5xl font-bold text-white">
                Dashboard
            </h1>

            <p className="mt-2 text-slate-400">
                Welcome back 👋
            </p>

            {/* Dashboard Cards */}

            <div className="grid gap-8 mt-10 md:grid-cols-2 xl:grid-cols-4">

                <DashboardCard
                    title="Products"
                    value="128"
                    icon={<FaBoxOpen />}
                    color="bg-red-600"
                />

                <DashboardCard
                    title="Users"
                    value="542"
                    icon={<FaUsers />}
                    color="bg-blue-600"
                />

                <DashboardCard
                    title="Orders"
                    value="96"
                    icon={<FaCartShopping />}
                    color="bg-green-600"
                />

                <DashboardCard
                    title="Revenue"
                    value="₹2,54,000"
                    icon={<FaIndianRupeeSign />}
                    color="bg-yellow-500"
                />

            </div>

            {/* Charts */}

            <div className="grid gap-8 mt-10 lg:grid-cols-3">

                <div className="lg:col-span-2">

                    <SalesChart />

                </div>

                <OrderStatus />

            </div>

            {/* Bottom Section */}

            <div className="grid gap-8 mt-10 lg:grid-cols-3">

                <div className="lg:col-span-2">

                    <OrderTable />

                </div>

                <TopProducts />

            </div>

        </AdminLayout>

    );

}