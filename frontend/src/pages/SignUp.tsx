import React from "react";
import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import NavBar from "../components/navbar/NavBar";
import Loading from "../components/Loading";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import CustomInput from "../components/CustomInput";
import axios from "../api/axiosInstance";
import endpoints from "../api/endpoints";
import { ErrorResponse, setFormErrors } from "../api/actions";

type FormData = {
  name: String;
  email: String;
  phone: number;
  password: String;
  password2: String;
};

const SignUp = () => {
  document.querySelector("title")!.textContent = "إنشاء حساب";
  const [loading, setLoading] = React.useState<boolean>(true);
  const [post, setPost] = React.useState<boolean>(false);
  const [failure, setFailure] = React.useState<string | null>(null);
  const navigate = useNavigate();

  const methods = useForm<FormData>();
  const password = methods.watch("password");

  const onSubmit: SubmitHandler<FormData> = (data: FormData) => {
    setFailure(null);
    setPost(true);
    axios
      .post(endpoints.users, data)
      .then((response) => {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        navigate("/");
      })
      .catch((error) => {
        const errorResponse = error as ErrorResponse;
        setFormErrors<FormData>(
          errorResponse,
          methods.setError,
          setFailure,
          "خطأ أثناء التسجيل"
        );
      })
      .finally(() => {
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
          <FormProvider {...methods}>
            <form
              onSubmit={methods.handleSubmit(onSubmit)}
              className="content w-full max-sm:px-5 sm:w-96 flex flex-col gap-y-8"
            >
              <h1 className="font-bold text-4xl text-primary">إنشاء حساب</h1>

              <CustomInput
                name="name"
                type="text"
                id="name"
                placeholder="الاسم"
                label="الاسم :"
                inputClassName={`text-input ${
                  methods.formState.errors.name && "error"
                }`}
                validationRules={{
                  required: "أدخل الاسم",
                }}
                autoFocus={true}
                control={methods.control}
              />

              <CustomInput
                name="email"
                type="text"
                id="email"
                placeholder="البريد الإلكتروني"
                label="البريد الإلكتروني :"
                inputClassName={`text-input ${
                  methods.formState.errors.email && "error"
                }`}
                validationRules={{
                  required: "أدخل البريد الإلكتروني",
                  pattern: {
                    value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: "أدخل بريد الكتروني صالح",
                  },
                }}
                control={methods.control}
              />

              <CustomInput
                name="phone"
                type="text"
                id="phone"
                placeholder="رقم الموبايل"
                label="رقم الموبايل :"
                inputClassName={`text-input ${
                  methods.formState.errors.phone && "error"
                }`}
                validationRules={{
                  required: "أدخل رقم الموبايل",
                  pattern: {
                    value: /^[0-9]{11,}$/,
                    message: "أدخل رقم موبايل صالح",
                  },
                }}
                control={methods.control}
              />

              <CustomInput
                name="password"
                type="password"
                id="password"
                placeholder="كلمة المرور"
                label="كلمة المرور :"
                inputClassName={`text-input ${
                  methods.formState.errors.password && "error"
                }`}
                validationRules={{
                  required: "أدخل كلمة المرور",
                  minLength: {
                    value: 8,
                    message: "كلمة مرور قصيرة",
                  },
                }}
                control={methods.control}
              />

              <CustomInput
                name="password2"
                type="password"
                id="password2"
                placeholder="تأكيد كلمة المرور"
                label="تأكيد كلمة المرور :"
                inputClassName={`text-input ${
                  methods.formState.errors.password2 && "error"
                }`}
                validationRules={{
                  required: "تأكيد كلمة المرور",
                  validate: (value) =>
                    value === password || "كلمة مرور غير متطابقة",
                }}
                control={methods.control}
              />

              {failure && (
                <p className="text-center font-bold text-base text-red-600">
                  {failure}
                </p>
              )}

              <div>
                <Button
                  htmlType="submit"
                  className="w-full h-auto bg-primary py-3 text-white hover:text-white hover:border-transparent
                                    border-transparent hover:bg-primary-500 text-base"
                  loading={post}
                >
                  إنشاء حساب
                </Button>
              </div>
              <div className="font-bold text-gray-400">
                لديك حساب بالفعل؟{" "}
                <Link to={"/login"} className="text-primary underline">
                  {" "}
                  تسجيل دخول
                </Link>
              </div>
            </form>
          </FormProvider>
        </div>
      )}
      <Footer />
    </>
  );
};

export default SignUp;
