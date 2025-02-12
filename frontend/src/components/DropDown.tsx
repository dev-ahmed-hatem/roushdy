import React from "react";
import { IoMdArrowDropdownCircle } from "react-icons/io";
import { Link } from "react-router-dom";

export type MenuItem = {
  title: string;
  url?: string;
};

export type DropDownProps = {
  title: string;
  items: MenuItem[];
  emptyMessage?: string;
};

const DropDown: React.FC<DropDownProps> = ({
  title,
  items,
  emptyMessage = "لا يوجد محتوى",
}) => {
  const [open, setOpen] = React.useState<boolean>(false);
  const menuRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (menuRef.current) {
      if (open) {
        menuRef.current.style.height = menuRef.current.scrollHeight + "px";
      } else {
        menuRef.current.style.height = "0";
      }
    }
  }, [open]);

  return (
    <>
      <div className={`rounded-xl border border-gray-300 hover:shadow`}>
        <div
          className={`h-20 flex items-center px-3 md:px-6 lg:px-8 cursor-pointer relative border-b  ${
            open && "text-primary"
          }`}
          onClick={() => {
            setOpen(!open);
          }}
        >
          <span
            className={`inline-block rounded-full border-8 ${
              open ? "border-primary-600" : "border-gray-600"
            }
                         size-6 me-3 md:me-6`}
          />
          <h1 className="font-bold text-lg">{title}</h1>
          <div
            className={`toggle absolute end-5 sm:end-12 md:end-20 font-bold flex gap-x-1`}
          >
            <IoMdArrowDropdownCircle
              className={`text-2xl ${open && "rotate-180"}`}
            />
            {open ? "إخفاء" : "عرض"}
          </div>
        </div>
        <div
          className={`content ps-16 overflow-hidden  ${open && "my-5 pe-2"}`}
          ref={menuRef}
        >
          <ul className="list-[square] flex flex-col gap-y-3 font-bold">
            {items.length == 0 ? (
              <p className="font-bold text-center">{emptyMessage}</p>
            ) : (
              <>
                {items.map((item, index) =>
                  item.url ? (
                    <Link
                      key={index}
                      to={item.url}
                      className="underline hover:text-gray-500"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <li key={index}> {item.title}</li>
                  )
                )}
              </>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default DropDown;
