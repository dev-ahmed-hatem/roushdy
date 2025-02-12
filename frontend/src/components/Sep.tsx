import React from "react";

const Sep: React.FC<{ className?: string }> = ({ className }) => {
  return <div className={`h-[2px] w-3/4 m-auto bg-black ${className}`} />;
};

export default Sep;
