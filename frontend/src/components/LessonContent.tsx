import React from "react";
import "@vidstack/react/player/styles/base.css";
import devtoolsDetect from "devtools-detect";
import Player from "./player";
import DropDown, { MenuItem } from "./DropDown";
import { Lesson } from "../types/lessons";

interface DevToolsChangeDetail {
  isOpen: boolean;
  orientation: string;
}

const LessonContent: React.FC<{ lesson: Lesson }> = ({ lesson }) => {
  // checking dev tools state
  const [isDevToolsOpen, setIsDevToolsOpen] = React.useState(
    devtoolsDetect.isOpen
  );

  const lessonAppendices: MenuItem[] = lesson.appendix_set.map((appendix) => {
    return { title: appendix.content, url: appendix.link ?? undefined };
  });

  React.useEffect(() => {
    const handleChange = (event: Event) => {
      const customEvent = event as CustomEvent<DevToolsChangeDetail>;
      setIsDevToolsOpen(customEvent.detail.isOpen);
    };

    window.addEventListener("devtoolschange", handleChange);

    return () => {
      window.removeEventListener("devtoolschange", handleChange);
    };
  }, []);

  return (
    <div className="p-6 md:p-10 flex flex-col gap-y-4 md:gap-y-8">
      <div className="video max-w-4xl w-full mx-auto">
        {isDevToolsOpen ? (
          <div className="w-full h-52 sm:h-96 lg:h-[500px] bg-black"></div>
        ) : (
          <Player title={lesson.name} url={lesson.link} />
        )}
      </div>
      <h2 className="font-bold text-2xl">{lesson.name}</h2>
      <p className="text-base lg:text-lg max-w-xl text-justify">
        {lesson.description}
      </p>
      <DropDown
        title="ملحقات الدرس"
        items={lessonAppendices}
        emptyMessage="لا يوجد ملحقات للدرس"
      />
    </div>
  );
};

export default LessonContent;
