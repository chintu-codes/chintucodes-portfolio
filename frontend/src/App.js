import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NoiseGrain from "@/components/NoiseGrain";
import CursorFollower from "@/components/CursorFollower";
import ScrollMotion from "@/components/ScrollMotion";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Hackathons from "@/components/sections/Hackathons";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

const Portfolio = () => {
    return (
        <main className="relative min-h-screen w-full bg-background text-foreground clip-x">
            <NoiseGrain />
            <CursorFollower />
            <ScrollMotion />
            <Navigation />
            <Hero />
            <About />
            <Skills />
            <Hackathons />
            <Projects />
            <Experience />
            <Contact />
            <Footer />
        </main>
    );
};

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Portfolio />} />
                <Route path="*" element={<Portfolio />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
