import { FC } from "react";
import NavBar from "../components/navbar/NavBar";
import { Hero } from "../components/Hero";
import Classes from "../components/Classes";
import Howto from "../components/Howto";
import Footer from "../components/Footer";
import { Outlet, useMatch } from "react-router-dom";

const Home: FC = () => {
  document.querySelector("title")!.textContent = "د/ أحمد رشدي";
  const isHome = useMatch("/");

  return (
    <>
      <NavBar />
      {isHome ? (
        <>
          <Hero />
          <Classes />
          <Howto />
          {/* <About /> */}
          {/* <Features /> */}
          <div className="h-24"></div>
        </>
      ) : (
        <Outlet />
      )}
      <Footer />
    </>
  );
};

export default Home;
