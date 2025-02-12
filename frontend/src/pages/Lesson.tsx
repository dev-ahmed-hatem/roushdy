import React from "react";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import LessonActivate from "../components/LessonActivate";
import LessonContent from "../components/LessonContent";
import { type Lesson as LessonType } from "../types/lessons";
import Loading from "../components/Loading";
import { checkRegisteredLesson } from "../api/actions";

const Lesson = () => {
  const { classNo, slug } = useParams();

  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [lessonData, setLessonData] = React.useState<LessonType | null>(null);

  const [isActivated, setIsActivated] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (slug) {
      checkRegisteredLesson(slug)
        .then((response) => {
          const registered = response.data.lesson_registered;
          if (registered) {
            setIsActivated(true);
            setLessonData(response.data.lesson);
          }
        })
        .catch((error) => {
          const errorData: string | null = error.response?.data?.error;
          if (errorData && errorData.includes("not exist")) {
            setError("درس غير موجود");
          } else {
            setError("خطأ أثناء تحميل الدرس");
          }
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
      setError("خطأ أثناء تحميل الدرس");
    }
  }, []);

  return (
    <div className="p-7 lg:p-10 max-w-7xl m-auto">
      <div className="breadcrumbs">
        <Breadcrumbs classNo={classNo!} lesson={lessonData?.name ?? slug!} />
      </div>
      {loading ? (
        <Loading />
      ) : error ? (
        <div className="font-bold text-lg text-center h-[60vh] flex items-center justify-stretch">
          <p className="text-red-500 border rounded-lg border-red-500 w-full p-4">
            {error}
          </p>
        </div>
      ) : (
        <>
          {isActivated ? (
            <LessonContent lesson={lessonData!} />
          ) : (
            <LessonActivate
              setIsActivated={setIsActivated}
              setLessonData={setLessonData}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Lesson;
