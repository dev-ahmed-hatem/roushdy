import { Link } from "react-router-dom";

export const Hero = () => {
  const storedUser = localStorage.getItem("user");

  return (
    <div
      className="bg-gradient-to-b from-[#D9D9D9] to-[#d3b198] flex justify-between items-center gap-x-8 
        p-10 md:px-10 md:py-20 lg:px-24 max-sm:flex-col-reverse max-sm:gap-y-8"
    >
      <div className="content flex flex-col gap-y-10 md:max-w-md lg:max-w-lg">
        <h1 className="font-bold text-2xl lg:text-4xl">
          التفوق والإمتياز يبدأ الآن
        </h1>
        <p className="text-lg lg:text-xl leading-9">
          مرحبًا بك في منصة اللغة الإنجليـزية المرحلة الثانوية، حيث نقدم لك
          تجربة تعليمية استثنائية تهدف إلى تطوير مهاراتك في اللغة الإنجليزية
          بشكل شيق وفعّال.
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
