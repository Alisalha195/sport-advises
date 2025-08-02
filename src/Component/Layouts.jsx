import react from "react";
import Nav from "./Nav/Nav";
import Footer from "./Footer/Footet";
import { Outlet } from "react-router-dom";
const Layouts = () => {
    return (
        <div>
            <Nav />
            <Outlet />
            <Footer />
        </div>
    )
}

export default Layouts