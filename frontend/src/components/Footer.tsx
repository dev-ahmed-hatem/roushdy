import { FaFacebook, FaTelegram, FaWhatsapp } from "react-icons/fa";

const links = [
  {
    url: "https://wa.me/201145155273",
    icon: <FaWhatsapp />,
  },
  {
    url: "https://www.facebook.com/share/1EP6rh6XPS/",
    icon: <FaFacebook />,
  },
  {
    url: "https://t.me/+201145155273",
    icon: <FaTelegram />,
  },
];

const Footer = () => {
  return (
    <>
      <footer className="bg-black text-white p-10 sm:p-16 md:p-20 flex flex-col md:flex-row gap-10">
        <div className="text w-full md:w-2/3">
          <h1 className="font-bold text-3xl mb-5">د/ أحمد رشدي</h1>
          {/* <p className="text-justify max-w-lg">
            نقدم فرصًا تعليمية مميزة لتعليم اللغة الإنجليزية للصف الثالث
            الثانوي. استاذنا ومؤسس المنصة هو الأستاذ محمد المنسي، خبير بخبرة
            واسعة في مجال تعليم اللغة الإنجليزية. نحن نسعى جاهدين لتقديم تعليم
            ذو جودة عالية وفعّال يساعد الطلاب على تحقيق نجاحهم في مسار تعليمهم.
            انضم إلينا وكن جزءًا من رحلة التعلم والتفوق والتميز.
          </p> */}
        </div>
        <div className="contact">
          <span className="font-bold text-xl mb-5 inline-block">تابعنا</span>
          <div className="links flex gap-x-5">
            {links.map((link, index) => (
              <a href={link.url} key={index}>
                <span className="inline-block text-4xl">{link.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>
      <div className="contact">
        <a
          href="https://linktr.ee/ahmed.hatem"
          target="_blank"
          className="block max-md:w-40 m-auto text-center text-sm underline font-bold"
        >
          صمم موقعك الخاص، تواصل مع المطور
        </a>
      </div>
    </>
  );
};

export default Footer;
