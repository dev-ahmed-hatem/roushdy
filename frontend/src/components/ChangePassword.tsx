import React from "react";
import { Button } from "antd";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import CustomInput from "./CustomInput";
import axios from "../api/axiosInstance";
import endpoints from "../api/endpoints";
import { ErrorResponse } from "../api/actions";

type FormData = {
  old_password: string;
  password: string;
  password2: string;
};

const ChangePassword = () => {
  const [post, setPost] = React.useState<boolean>(false);
  const [failure, setFailure] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  const methods = useForm<FormData>();
  const password = methods.watch("password");

  const onSubmit: SubmitHandler<FormData> = (data: FormData) => {
    setSuccess(null);
    setFailure(null);
    setPost(true);

    axios
      .post(endpoints.change_password, data)
      .then((response) => {
        setSuccess("تم تغيير كلمة المرور");
        methods.reset();
      })
      .catch((error) => {
        const errorResponse: ErrorResponse = error;
        if (errorResponse.response?.data) {
          for (const errorField in errorResponse.response.data) {
            methods.setError(errorField as keyof FormData, {
              message: errorResponse.response.data[errorField],
            });
          }
        } else {
          setFailure("خطأ أثناء العملية");
        }
      })
      .finally(() => {
        setPost(false);
      });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="password w-full flex flex-col gap-y-8"
      >
        <h2 className="font-bold text-xl md:text-2xl w-full">
          تغيير كلمة المرور :
        </h2>

        <CustomInput
          name="old_password"
          type="password"
          id="old_password"
          placeholder="كلمة المرور الحالية"
          label="كلمة المرور الحالية :"
          className={"md:w-[45%]"}
          inputClassName={`text-input ${
            methods.formState.errors.old_password && "error"
          }`}
          validationRules={{
            required: "أدخل كلمة المرور الحالية",
          }}
          control={methods.control}
        />

        <CustomInput
          name="password"
          type="password"
          id="password"
          placeholder="كلمة المرور الجديدة"
          label="كلمة المرور الجديدة :"
          className={"md:w-[45%]"}
          inputClassName={`text-input ${
            methods.formState.errors.password && "error"
          }`}
          validationRules={{
            required: "أدخل كلمة المرور الجديدة",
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
          className={"md:w-[45%]"}
          inputClassName={`text-input ${
            methods.formState.errors.password2 && "error"
          }`}
          validationRules={{
            required: "تأكيد كلمة المرور",
            validate: (value) => value === password || "كلمة مرور غير متطابقة",
          }}
          control={methods.control}
        />
        <div>
          {(success || failure) && (
            <p
              className={`font-bold text-base ${
                success ? "text-primary-500" : "text-red-600"
              }`}
            >
              {success ?? failure}
            </p>
          )}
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

export default ChangePassword;
