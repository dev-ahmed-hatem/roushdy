import { Button } from "antd";
import React from "react";
import CustomInput from "./CustomInput";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { registerLesson } from "../api/actions";
import { Lesson } from "../types/lessons";

type FormData = {
  code: string;
};

type LessonActivateProps = {
  setIsActivated: React.Dispatch<React.SetStateAction<boolean>>;
  setLessonData: React.Dispatch<React.SetStateAction<Lesson | null>>;
};

const LessonActivate: React.FC<LessonActivateProps> = ({
  setIsActivated,
  setLessonData,
}) => {
  const { slug } = useParams();

  const [post, setPost] = React.useState<boolean>(false);
  const [failure, setFailure] = React.useState<boolean>(false);

  const methods = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = (data: FormData) => {
    setPost(true);
    setFailure(false);
    methods.clearErrors();
    const postData = { slug: slug!, ...data };
    registerLesson(postData)
      .then((response) => {
        setLessonData(response.data.lesson);
        setIsActivated(true);
      })
      .catch((error) => {
        methods.setError("code", {
          message: error.response.data.error,
        });
      })
      .finally(() => {
        setPost(false);
      });
  };

  return (
    <div className="flex flex-col items-center">
      <h1 className="w-full my-8 text-2xl font-bold text-gray-600">
        هذا الدرس غير مسجل لديك
      </h1>
      <div className="mx-auto max-w-sm md:max-w-lg">
        <img src="./code-form.png" alt="" />
      </div>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          action=""
          className="w-full max-w-md flex flex-col gap-y-7"
        >
          <div className="font-bold text-2xl flex flex-col gap-y-4">
            <label htmlFor="phone" className="text-gray-600">
              أدخل كود التفعيل الخاص بالدرس
            </label>

            <CustomInput
              name="code"
              type="text"
              id="code"
              placeholder="الكود"
              inputClassName={`text-input ${
                methods.formState.errors.code && "error"
              }`}
              validationRules={{
                required: "أدخل الكود",
              }}
              autoFocus={true}
              control={methods.control}
            />
          </div>
          {failure && (
            <p className="text-center font-bold text-base text-red-600">
              خطأ أثناء التفعيل
            </p>
          )}
          <div>
            <Button
              htmlType="submit"
              loading={post}
              className="w-full h-auto bg-primary py-3 text-white hover:text-white hover:border-transparent
                            border-transparent hover:bg-primary-500 text-base"
            >
              تفعيل
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default LessonActivate;
