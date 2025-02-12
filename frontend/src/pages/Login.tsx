import React, { ReactNode } from "react";
import { Button, Input, InputRef } from "antd";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import NavBar from "../components/navbar/NavBar";
import { Controller, useForm } from "react-hook-form";
import axios from "../api/axiosInstance";
import endpoints from "../api/endpoints";
import Loading from "../components/Loading";

const Login = () => {
  const [post, setPost] = React.useState<boolean>(false);
  const [failure, setFailure] = React.useState<boolean>(false);
  const [loading, setLoading] = React.useState<boolean>(true);
  const phoneRef = React.useRef<InputRef>(null);
  const navigate = useNavigate();
  document.querySelector("title")!.textContent = "تسجيل دخول";

  const {
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm();

  const onSubmit = (data: any) => {
    setPost(true);
    setFailure(false);
    axios
      .post(endpoints.token_obtain, data)
      .then((response) => {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        setFailure(true);
        if (phoneRef.current) {
          phoneRef.current.focus();
        }
      })
      .finally(() => {
        reset();
        setPost(false);
      });
  };

  React.useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      navigate("/logout");
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <>
      <NavBar />
      {loading ? (
        <Loading className="h-lvh" />
      ) : (
        <div className="py-16 flex justify-center items-center gap-x-8">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="content w-full max-sm:px-5 sm:w-96 flex flex-col gap-y-8"
          >
            <h1 className="font-bold text-4xl text-primary">تسجيل دخول</h1>
            <div className="form-element flex flex-col gap-y-2">
              <label htmlFor="phone" className="text-gray-600">
                رقم الموبايل :
              </label>
              <Controller
                name="phone"
                control={control}
                rules={{ required: "أدخل رقم الموبايل" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    autoFocus
                    type="text"
                    size="large"
                    id="phone"
                    status={errors.phone ? "error" : ""}
                    placeholder="رقم الموبايل"
                    className={`border-2 p-3 text-base border-gray-200 focus:ring-0 focus:border-primary-400 font-cairo ${
                      errors.phone && "input-error"
                    }`}
                    ref={phoneRef}
                  />
                )}
              />
              {errors.phone && (
                <p className="form-field-error">
                  {errors.phone.message as ReactNode}
                </p>
              )}
            </div>
            <div className="form-element flex flex-col gap-y-2">
              <label htmlFor="password" className="text-gray-600">
                كلمة المرور :
              </label>
              <Controller
                name="password"
                control={control}
                rules={{ required: "أدخل كلمة المرور" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    type="password"
                    size="large"
                    status={errors.password ? "error" : ""}
                    id="password"
                    placeholder="كلمة المرور"
                    className={`border-2 p-3 text-base border-gray-200 focus:ring-0 focus:border-primary-400 font-cairo ${
                      errors.password && "input-error"
                    }`}
                  />
                )}
              />
              {errors.password && (
                <p className="form-field-error">
                  {errors.password.message as ReactNode}
                </p>
              )}
            </div>
            {failure && (
              <p className="text-center font-bold text-base text-red-600">
                بيانات تسجيل خاطئة
              </p>
            )}
            <div>
              <Button
                htmlType="submit"
                className="w-full h-auto bg-primary py-3 text-white hover:text-white hover:border-transparent
                            border-transparent hover:bg-primary-500 text-base"
                loading={post}
              >
                تسجيل دخول
              </Button>
            </div>
            <div className="font-bold text-gray-400">
              ليس لديك حساب؟{" "}
              <Link to={"/signup"} className="text-primary underline">
                {" "}
                إنشاء حساب
              </Link>
            </div>
          </form>
        </div>
      )}
      <Footer />
    </>
  );
};

export default Login;
