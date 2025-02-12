import React, { ReactNode } from "react";
import { Breadcrumb } from "antd";
import { get_class_title } from "../utils";
import { Link } from "react-router-dom";
import { ItemType } from "antd/es/breadcrumb/Breadcrumb";
import { AnyObject } from "antd/es/_util/type";

let itemRender: (
  route: ItemType,
  params: AnyObject,
  routes: ItemType[],
  paths: string[]
) => ReactNode | undefined = (currentRoute, params, items, paths) => {
  const isLast = currentRoute?.href === items[items.length - 1]?.href;

  return isLast ? (
    <span>{currentRoute.title}</span>
  ) : (
    <Link to={currentRoute.href!} className="text-primary-600 font-bold">
      {currentRoute.title}
    </Link>
  );
};

const Breadcrumbs: React.FC<{
  classNo?: string;
  lesson: string;
}> = ({ classNo, lesson }) => (
  <Breadcrumb
    items={[
      {
        title: `الصف ${get_class_title({ classNo: classNo })}`,
        href: `/class/${classNo}`,
      },
      {
        title: lesson,
        href: `/class/${classNo}/lesson/${lesson}`,
      },
    ]}
    className="text-base"
    itemRender={itemRender}
  />
);

export default Breadcrumbs;
