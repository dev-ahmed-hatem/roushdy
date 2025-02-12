import { Link } from "react-router-dom";
import "../css/classes.css";

const classes = [
  { title: "الصف الأول", imgSrc: "./1st.png", url: "/class/1" },
  { title: "الصف الثانى", imgSrc: "./2nd.png", url: "/class/2" },
  { title: "الصف الثالث", imgSrc: "./3rd.png", url: "/class/3" },
];

const Classes = () => {
  return (
    <div
      className="classes flex py-14 px-10 justify-evenly items-center
        flex-col sm:flex-row gap-y-10 flex-wrap md:py-20 md:px-14"
    >
      {classes.map((cls, index) => (
        <Link
          key={index}
          to={cls.url}
          className="cls border rounded-xl border-gray-300 max-w-72 pb-4 hover:shadow-2xl cursor-pointer overflow-hidden"
        >
          <div className="img-wrapper overflow-hidden">
            <img src={cls.imgSrc} alt="" />
          </div>
          <h2 className="text-center font-bold mt-3 text-lg">{cls.title}</h2>
        </Link>
      ))}
    </div>
  );
};

export default Classes;
