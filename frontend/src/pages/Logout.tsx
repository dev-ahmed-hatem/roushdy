import React from "react";
import NavBar from "../components/navbar/NavBar";
import Footer from "../components/Footer";
import { Button } from "antd";
import axios from "../api/axiosInstance";
import endpoints from "../api/endpoints";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  document.querySelector("title")!.textContent = "تسجيل خروج";
  const [post, setPost] = React.useState<boolean>(false);
  const [error, setError] = React.useState<String | null>(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    setPost(true);
    axios
      .post(endpoints.logout)
      .then((response) => {
        localStorage.removeItem("user");
        navigate("/login");
      })
      .catch((error) => {
        console.error(error);
        setError(error.detail);
      })
      .then(() => {
        setPost(false);
      });
  };

  React.useEffect(() => {
    if (!localStorage.getItem("user")) {
      navigate("/login");
    }
  }, []);
  return (
    <>
      <NavBar />
      <div className="m-8 min-h-[40vh]">
        <span className="text-lg">هل أنت متأكد تريد الخروج من الحساب؟</span>
        {error && <p className="text-red-600 text-lg">{error}</p>}
        <Button
          htmlType="button"
          className="h-auto bg-primary px-5 py-3 text-white font-bold hover:text-white hover:border-transparent
                            border-transparent hover:bg-primary-500 text-base ms-4 mt-2 block"
          loading={post}
          onClick={handleLogout}
        >
          خروج
        </Button>
      </div>
      <Footer />
    </>
  );
};

export default Logout;
