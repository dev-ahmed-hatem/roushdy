const Howto = () => {
  return (
    <div
      className="flex w-4/5 m-auto bg-[#FEF5E1] rounded-xl justify-evenly items-center
        flex-col sm:flex-row py-12 px-9 md:p-14 gap-y-8 gap-x-5"
    >
      <div className="content">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl">
          كيفية الإشتراك
        </h1>
        <ol className="list-decimal text-base md:text-lg lg:text-xl ps-4 md:ps-10 mt-6">
          <li>قم بإنشاء حساب</li>
          <li>احصل علي الكود مباشرة من الواتس</li>
          <li>اذهب للدرس وفعل الدرس بالكود</li>
          <li>سيتم تفعيل الدرس للمشاهدة</li>
        </ol>
      </div>
      <div className="img">
        <img src="/howto.png" alt="" />
      </div>
    </div>
  );
};

export default Howto;
