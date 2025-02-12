import React from "react";
import { Button } from "antd";
import { User } from "../types/users";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import CustomInput from "./CustomInput";
import axios from "../api/axiosInstance";
import { setFormErrors } from "../api/actions";

type FormData = {
  name: string;
  email: string;
  phone: string;
};

const AccountDetails = () => {
  const storedUser: User = JSON.parse(localStorage.getItem("user")!);
  const [post, setPost] = React.useState<boolean>(false);
  const [failure, setFailure] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  const methods = useForm<FormData>({ defaultValues: { ...storedUser } });

  const onSubmit: SubmitHandler<FormData> = (data: FormData) => {
    setSuccess(null);
    setFailure(null);
    setPost(true);

    axios
      .patch(storedUser.url, data)
      .then((response) => {
        localStorage.setItem("user", JSON.stringify(response.data));
        setSuccess("تم حفظ البيانات");
      })
      .catch((error) => {
        setFormErrors(error, methods.setError, setFailure, "خطأ أثناء الحفظ");
      })
      .finally(() => {
        setPost(false);
      });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="content w-full flex flex-col gap-y-6"
      >
        <h2 className="font-bold text-xl md:text-2xl w-full">
          بيانات الحساب :
        </h2>
        <CustomInput
          name="name"
          type="text"
          id="name"
          placeholder="الاسم"
          label="الاسم :"
          inputClassName={`md:max-w-[45%] text-input ${
            methods.formState.errors.name && "error"
          }`}
          validationRules={{
            required: "أدخل الاسم",
          }}
          control={methods.control}
        />
        <div className="md:w-[45%] flex justify-between items-end gap-x-6">
          <CustomInput
            name="email"
            type="text"
            id="email"
            placeholder="البريد الإلكتروني"
            label="البريد الإلكتروني :"
            className={"w-full"}
            inputClassName={`block text-input ${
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
          {storedUser.email_verified ? (
            <span className="text-primary-500 font-bold text-sm text-nowrap flex items-center">
              تم التحقق
            </span>
          ) : (
            <Button
              className="w-20 h-auto bg-orange-400 py-3 text-white hover:text-white hover:border-transparent
                    border-transparent hover:bg-orange-500 text-base"
            >
              تحقق
            </Button>
          )}
        </div>

        <CustomInput
          name="phone"
          type="text"
          id="phone"
          placeholder="رقم الموبايل"
          label="رقم الموبايل :"
          inputClassName={`md:max-w-[45%] text-input ${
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

        {(success || failure) && (
          <p
            className={`font-bold text-base ${
              success ? "text-primary-500" : "text-red-600"
            }`}
          >
            {success ?? failure}
          </p>
        )}

        <div>
          <Button
            htmlType="submit"
            className="w-20 h-auto bg-primary py-3 text-white hover:text-white hover:border-transparent
                        border-transparent hover:bg-primary-500 text-base"
            loading={post}
          >
            حفظ
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default AccountDetails;
