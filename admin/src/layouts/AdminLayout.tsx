import Sidebar from "../components/Sidebar";

interface Props {
    children: React.ReactNode;
}

export default function AdminLayout({
    children,
}: Props) {

    return (

        <div className="flex bg-[#090909]">

            <Sidebar />

            <main className="flex-1 p-10">

                {children}

            </main>

        </div>

    );

}