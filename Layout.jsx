import { Outlet } from "react-router-dom";

import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

function Layout() {

    return (
        <div className="min-h-screen flex flex-col bg-slate-100">

            <NavBar />

            <main className="flex-1 w-full pt-16">

                <Outlet />

            </main>

            <Footer />

        </div>
    );
}

export default Layout;