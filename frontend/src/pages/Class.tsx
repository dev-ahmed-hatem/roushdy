import React from "react";
import Sep from "../components/Sep";
import DropDown from "../components/DropDown";
import Contact from "../components/Contact";
import { Outlet, useLocation, useParams } from "react-router-dom";
import { get_class_title } from "../utils";
import { fetchGradeUnits } from "../api/actions";
import { Unit } from "../types/lessons";
import Loading from "../components/Loading";

const Grade: React.FC = ({}) => {
  const { classNo, slug } = useParams();
  const title = get_class_title({ classNo: classNo });
  const [units, setUnits] = React.useState<Unit[] | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<boolean>(false);

  const location = useLocation();

  React.useEffect(() => {
    if (slug) {
      setUnits(null);
      return;
    }

    setError(false);
    setUnits(null);
    setLoading(true);
    if (classNo) {
      fetchGradeUnits(Number(classNo))
        .then((response) => {
          setUnits(response.data);
        })
        .catch((error) => {
          setError(true);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [classNo, location.pathname]);

  if (slug) return <Outlet />;

  return (
    <div className="p-7 lg:p-10 max-w-7xl m-auto">
      {/* <div
        className="banner bg-gradient-to-b from-white to-[#D0F6C2] max-w-sm
             md:max-w-lg m-auto rounded-[50px] md:rounded-[70px] lg:rounded-[100px]"
      >
        <img src="hero-img.png" alt="" />
      </div> */}
      <h1 className="font-bold text-3xl md:text-4xl mt-10">الصف {title}</h1>
      <h4 className="mt-4 text-lg">اختر درس وفعله باستخدام الكود</h4>
      <Sep className="my-8 md:my-12 lg:my-20" />
      <h2 className="font-bold text-2xl md:text-3xl mt-6 mb-5 lg:mt-10 lg:mb-8">
        الموديولات:{" "}
      </h2>
      <div className="drops flex flex-col gap-y-3">
        {loading ? (
          <Loading />
        ) : error ? (
          <p className="font-bold rounded-lg border border-red-500 p-4 text-center text-red-500">
            خطأ أثناء التحميل
          </p>
        ) : (
          <>
            {units?.length == 0 ? (
              <p className="font-bold rounded-lg border border-black p-4 text-center">
                لا يوجد موديولات حاليا
              </p>
            ) : (
              <>
                {units?.map((unit) => {
                  let items: {
                    title: string;
                    url: string;
                  }[] = [];
                  unit.lessons.map((lesson) => {
                    items.push({
                      title: lesson.name,
                      url: `lesson/${lesson.slug}`,
                    });
                  });
                  return (
                    <DropDown
                      key={unit.id}
                      title={unit.name}
                      items={items}
                      emptyMessage="لا يوجد دروس"
                    />
                  );
                })}
              </>
            )}
          </>
        )}
      </div>

      <div className="mt-20 mb-6">
        <Contact />
      </div>
    </div>
  );
};

export default Grade;
