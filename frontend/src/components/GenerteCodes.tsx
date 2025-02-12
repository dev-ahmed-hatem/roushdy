import React from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import CustomInput from "./CustomInput";
import { Button } from "antd";
import { generateCodes } from "../api/actions";

type FormData = {
  count: number;
};

const GenerteCodes: React.FC<{ lessonID: number; callback?: Function }> = ({
  lessonID,
  callback,
}) => {
  const methods = useForm<FormData>();

  const [post, setPost] = React.useState<boolean>(false);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [failure, setFailure] = React.useState<string | null>(null);

  const onSubmit: SubmitHandler<FormData> = (data) => {
    setPost(true);
    setSuccess(null);
    setFailure(null);
    generateCodes("lesson", lessonID, data.count)
      .then((response) => {
        setSuccess("تم إنشاء الأكواد");
        if (callback) callback();
      })
      .catch((error) => {
        setFailure("خطأ أثناء الإنشاء");
      })
      .finally(() => {
        setPost(false);
      });
  };

  return (
    <div className="p-4 mb-6">
      <h1 className="font-bold text-lg mb-8">إنشاء أكواد</h1>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <CustomInput
            name="count"
            type="number"
            id="count"
            placeholder="العدد"
            label="العدد :"
            className={"max-w-md"}
            inputClassName={`text-input w-64 h-10 ${
              methods.formState.errors.count && "error"
            }`}
            validationRules={{
              required: "أدخل عدد الأكواد",
              min: {
                value: 1,
                message: "أدخل عدد صحيح موجب",
              },
            }}
            control={methods.control}
          />

          {(success || failure) && (
            <p
              className={`font-bold text-sm mt-1 ${
                success ? "text-primary-500" : "text-red-600"
              }`}
            >
              {success ?? failure}
            </p>
          )}

          <div>
            <Button
              htmlType="submit"
              className="h-auto bg-primary mt-5 py-3 text-white hover:text-white hover:border-transparent
                            border-transparent hover:bg-primary-500 text-base"
              loading={post}
            >
              إنشاء
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default GenerteCodes;
