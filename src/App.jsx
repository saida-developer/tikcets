import {Routes, Route} from "react-router-dom";
import "./App.scss";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Concerts from "./pages/Concerts";
import Artists from "./pages/Artists";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BuyTickets from "./pages/BuyTickets";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <>
        <Header />
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/concerts" element={<Concerts/>} />
                <Route path="/artists" element={<Artists/>} />
                <Route path="/about" element={<About/>} />
                <Route path="/contact" element={<Contact/>} />
                <Route path="/buy" element={<BuyTickets/>} />
                <Route path="*" element={<NotFound/>} />

            </Routes>
            <Footer />
        </>
    )
}
export default App;