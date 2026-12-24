import React, { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Aboutme from "./components/Aboutme/Aboutme";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import Services from "./components/Services/Services";
import Skills from "./components/Skills/Skills";
import SkipLink from "./components/ui/SkipLink";
import Works from "./components/Works/Works";

export default function App() {
  // The browser looks for the #section in the URL before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Home />
        <Aboutme />
        <Skills />
        <Works />
        <Services />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-center" />
    </>
  );
}
