import React from "react";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import Escolaridade from "./components/Escolaridade";
import Perfil from "./components/Perfil";
import Footer from "./components/Footer";
import Cursos from "./components/Cursos";
import "./index.css";

export default function App() {
    return (
        <div className="font-sans">
            <NavBar />
            <Home />
            <Escolaridade />
            <Perfil />
            <Footer/>
            <Cursos/>
        </div>
    );
}
