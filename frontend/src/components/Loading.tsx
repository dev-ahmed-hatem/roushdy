import { Spin } from "antd";
import React from "react";

const Loading = ({
  size = "large",
  className = "",
}: {
  size?: "small" | "large" | "default";
  className?: string;
}) => {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <Spin size={size} />
    </div>
  );
};

export default Loading;
