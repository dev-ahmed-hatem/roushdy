import { Button, Empty, Select, Table, TableProps } from "antd";
import React from "react";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import { ActivationCode, Lesson } from "../types/lessons";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../components/Loading";
import { getActivationCodes, getLessonList } from "../api/actions";
import { AxiosError } from "axios";
import DeleteCodeButton from "../components/DeleteCodeButton";
import GenerteCodes from "../components/GenerteCodes";

type TableData = {
  key: React.Key;
  code: string;
  is_used: boolean;
  lesson: string;
};

const columns: TableProps<TableData>["columns"] = [
  {
    title: "الكود",
    key: "code",
    dataIndex: "code",
  },
  {
    title: "الدرس",
    key: "lesson",
    dataIndex: "lesson",
  },
  {
    title: "الحالة",
    key: "is_used",
    dataIndex: "is_used",
    render: (_, { is_used }) => (
      <span
        className={`${is_used ? "text-red-600" : "text-primary-600"} font-bold`}
      >
        {is_used ? "مستخدم" : "غير مستخدم"}
      </span>
    ),
  },
  {
    title: "اجراءات",
    key: "actions",
    render: (_, record) => {
      return <DeleteCodeButton codeID={Number(record.key)} />;
    },
  },
];

const ActivationCodes = () => {
  const { classNo, slug } = useParams();

  const [lessonLoading, setLessonLoading] = React.useState<boolean>(true);
  const [codesLoading, setCodesLoading] = React.useState<boolean>(true);
  const [lessons, setLessons] = React.useState<Lesson[]>([]);
  const [pagination, setPagination] = React.useState<{
    current_page: number;
    total_pages: number;
    page_size: number;
    count: number;
  } | null>(null);
  const [codes, setCodes] = React.useState<ActivationCode[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  const navigate = useNavigate();

  const onChange = (value: string) => {
    navigate(`/class/${classNo}/lesson/${value}/activation-codes`);
  };

  const onSearch = (value: string) => {
    lessonList(value);
  };

  const lessonList = (search: string = "") => {
    getLessonList(search)
      .then((response) => {
        const lessons: Lesson[] = response.data;
        setLessons(lessons);
        if (
          !lessons.find((value) => {
            return value.slug === slug;
          })
        ) {
          setError("درس غير موجود");
        } else {
          codeList();
        }
      })
      .catch((error: AxiosError) => {
        setLessons([]);
        if (error.status == 403) {
          setError("عذرا، ليس لديك أذونات هنا");
        } else {
          setError("خطأ أثناء تحميل الدرس");
        }
      })
      .finally(() => {
        setLessonLoading(false);
      });
  };

  const codeList = (page: number = 1) => {
    setCodesLoading(true);
    setPagination(null);
    setCodes([]);
    getActivationCodes(slug, page)
      .then((response) => {
        setCodes(response.data.results);
        setPagination({
          current_page: response.data.current_page,
          total_pages: response.data.total_pages,
          count: response.data.count,
          page_size: response.data.page_size,
        });
      })
      .catch((error: AxiosError) => {
        setCodes([]);
        if (error.status == 403) {
          setError("عذرا، ليس لديك أذونات هنا");
        } else {
          setError("خطأ أثناء تحميل الأكواد");
        }
      })
      .finally(() => {
        setCodesLoading(false);
      });
  };

  React.useEffect(() => {
    lessonList();
  }, []);

  React.useEffect(() => {
    if (!error) {
      codeList();
    }
  }, [slug]);

  if (lessonLoading) return <Loading className="h-[60vh]" />;

  if (error)
    return (
      <div className="font-bold text-lg text-center mx-8 h-[60vh] flex items-center justify-stretch">
        <p className="text-red-500 border rounded-lg border-red-500 w-full p-4">
          {error}
        </p>
      </div>
    );

  return (
    <div>
      <h1 className="font-bold text-2xl text-center py-4">أكواد التفعيل</h1>
      <div className="lesson-select p-4 mb-8 overflow-visible">
        <label htmlFor="lesson">الدرس: </label>
        <Select
          id="lesson"
          showSearch
          onChange={onChange}
          onSearch={onSearch}
          optionFilterProp={"slug"}
          options={lessons.map((lesson) => ({
            ...lesson,
            value: lesson.slug,
          }))}
          defaultValue={slug}
          notFoundContent={
            <Empty
              image={Empty.PRESENTED_IMAGE_DEFAULT}
              description="لا توجد نتائج"
            />
          }
          className="w-64 h-10 ms-8 z-50"
        />
      </div>
      <GenerteCodes
        lessonID={lessons.find((lesson) => lesson.slug === slug)?.id!}
        callback={codeList}
      />
      <div className="table-wrapper px-3 py-6">
        {codesLoading ? (
          <Loading className="h-[40vh]" />
        ) : (
          <>
            <h1 className="font-bold text-xl mb-10">الأكواد الحالية</h1>
            <Table<TableData>
              columns={columns}
              locale={{
                emptyText: (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_DEFAULT}
                    description="لا توجد أكواد"
                  />
                ),
              }}
              dataSource={codes.map((code) => ({
                key: code.id,
                code: code.code,
                is_used: code.is_used,
                lesson: code.lesson,
              }))}
              pagination={{
                position: ["bottomCenter"],
                current: pagination?.current_page,
                total: pagination?.count,
                pageSize: pagination?.page_size,
                showTitle: false,
                showTotal: (total, range) => {
                  return (
                    <span style={{ direction: "rtl" }}>
                      عرض {range[0]} : {range[1]} من {pagination?.count}
                    </span>
                  );
                },
                itemRender: (page, type, element) => {
                  return type === "prev" ? (
                    <span title="السابق">
                      <Button
                        onClick={() => {
                          codeList(pagination!.current_page - 1);
                        }}
                        disabled={pagination?.current_page == 1}
                        className={`${
                          pagination?.current_page == 1 && "cursor-not-allowed"
                        }`}
                      >
                        <GrFormNext />
                      </Button>
                    </span>
                  ) : type === "next" ? (
                    <span title="التالي">
                      <Button
                        onClick={() => {
                          codeList(pagination!.current_page + 1);
                        }}
                        disabled={
                          pagination?.current_page == pagination?.total_pages
                        }
                        className={`${
                          pagination?.current_page == pagination?.total_pages &&
                          "cursor-not-allowed"
                        }`}
                      >
                        <GrFormPrevious />
                      </Button>
                    </span>
                  ) : (
                    <span
                      title={String(page)}
                      className="block w-full h-full"
                      onClick={() => {
                        if (page === pagination?.current_page) return;

                        codeList(page);
                      }}
                    >
                      {page}
                    </span>
                  );
                },
              }}
            ></Table>
          </>
        )}
      </div>
    </div>
  );
};

export default ActivationCodes;
