import { FC } from "react";
import NavBar from "../components/navbar/NavBar";
import { Hero } from "../components/Hero";
import Classes from "../components/Classes";
import Howto from "../components/Howto";
import About from "../components/About";
import Features from "../components/Features";
import Footer from "../components/Footer";
import { Outlet, useMatch } from "react-router-dom";

const Home: FC = () => {
  document.querySelector("title")!.textContent = "أ/ محمد المنسي";
  const isHome = useMatch("/");

  return (
    <>
      <NavBar />
      {isHome ? (
        <>
          <Hero />
          <Classes />
          <Howto />
          <About />
          <Features />
        </>
      ) : (
        <Outlet />
      )}
      <Footer />
    </>
  );
};

export default Home;
