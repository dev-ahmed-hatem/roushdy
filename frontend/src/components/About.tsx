const About = () => {
  return (
    <div
      className="flex w-4/5 m-auto rounded-xl justify-between items-center
    flex-col md:flex-row my-10 py-12 px-9 md:p-14 gap-y-12 gap-x-10"
    >
      <div className="img lg:w-80 lg:text-center">
        <img src="/about.png" className="w-full" alt="" />
      </div>
      <div className="content">
        <h1 className="font-bold text-3xl lg:text-4xl">عن أستاذ محمد المنسي</h1>
        <p className="text-base lg:text-lg max-w-xl mt-6 text-justify">
          معلم ومؤسس منصة تعليمية متخصصة في تعليم اللغة الإنجليزية للصف الثالث
          الثانوي. يتميز الأستاذ محمد بخبرة واسعة في ميدان تعليم اللغة
          الإنجليزية، وهو ملتزم بتقديم أعلى مستويات التعليم والمعرفة للطلاب.
          استاذ محمد المنسي يجمع بين الخبرة العملية والشغف بتقديم التعليم
          الجودة، ويعتبر من المعلمين الملهمين الذين يسعون دائمًا لبناء جيل واعد
          وملم باللغة الإنجليزية.
        </p>
      </div>
    </div>
  );
};

export default About;
