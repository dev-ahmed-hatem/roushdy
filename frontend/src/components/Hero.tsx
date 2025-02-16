import { Link } from "react-router-dom";

export const Hero = () => {
  const storedUser = localStorage.getItem("user");

  return (
    <div
      className="bg-gradient-to-b from-[#D9D9D9] to-[#d3b198] flex justify-between items-center gap-x-8 
        p-10 md:px-10 md:py-20 lg:px-24 max-sm:flex-col-reverse max-sm:gap-y-8"
    >
      <div className="content flex flex-col gap-y-10 md:max-w-md lg:max-w-lg">
        <h1 className="font-bold text-2xl lg:text-4xl">د/ أحمد رشدي</h1>
        <p className="text-lg lg:text-xl leading-9">
          مرحبًا بيك في محاضرات الهستولوجي مع د. أحمد رشدي، هنا هنشرحلك المادة
          بطريقة سهلة وبسيطة، من غير تعقيد، عشان تفهمها بسرعة وبأقل مجهود!
        </p>
        {!storedUser && (
          <Link
            to={"/signup"}
            className="subscribe bg-primary-600 hover:bg-primary-500 p-3 w-full flex justify-center items-center
        text-white text-xl rounded-lg"
          >
            اشترك الآن
          </Link>
        )}
      </div>
      <div className="img">
        <img src="./photo.jpeg" className="h-80 rounded-lg" />
      </div>
    </div>
  );
};
