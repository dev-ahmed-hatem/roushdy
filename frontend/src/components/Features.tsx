const features = [
  {
    title: "دروس مبتكرة",
    imgSrc: "/grad-icon.png",
  },
  {
    title: "ملحقات ومذكرات",
    imgSrc: "/book-icon.png",
  },
  {
    title: "رد علي الأسئلة",
    imgSrc: "/support-icon.png",
  },
];

const Features = () => {
  return (
    <div className="w-3/4 m-auto my-10 font-bold">
      <h1 className="text-center text-4xl">ماذا يميزنا؟</h1>
      <div className="features flex flex-col flex-wrap sm:flex-row my-10 justify-center gap-x-44 gap-y-12">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-y-2 text-lg"
          >
            <img src={feature.imgSrc} alt="" /> <p>{feature.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
