import { FC } from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/navbar/NavBar";
import Footer from "../components/Footer";

const NotFound: FC = () => {
  return (
    <>
      <NavBar />
      <div className="flex flex-col items-center justify-center py-8">
        <div className="text-center px-10 pb-8 font-bold text-2xl text-primary-600">
          هل أنت تـــائه ؟
        </div>
        <div>
          <img src="./404-img.svg" alt="" />
        </div>
        <Link
          to={"/"}
          className="p-6 h-8 bg-primary-600 flex items-center justify-center rounded-xl text-white border-2
            border-primary-600 hover:bg-transparent hover:text-primary-600"
        >
          الرئيسية{" "}
        </Link>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
