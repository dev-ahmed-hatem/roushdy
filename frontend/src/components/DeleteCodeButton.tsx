import { Button } from "antd";
import React from "react";
import { deleteCode } from "../api/actions";

const DeleteCodeButton: React.FC<{ codeID: number }> = ({ codeID }) => {
  const [post, setPost] = React.useState<boolean>(false);
  const [success, setSuccess] = React.useState<boolean>(false);
  const [failure, setFailure] = React.useState<boolean>(false);

  const handleClick = () => {
    setPost(true);
    setFailure(false);
    deleteCode(codeID)
      .then((response) => {
        setSuccess(true);
      })
      .catch((error) => {
        setFailure(true);
      })
      .finally(() => {
        setPost(false);
      });
  };

  if (success)
    return <span className="block text-yellow-600 font-bold">تم الحذف</span>;

  return (
    <Button
      htmlType="button"
      onClick={handleClick}
      size="small"
      className={`w-28 h-auto ${
        failure ? "bg-yellow-500" : "bg-red-500"
      } py-2 px-1 text-white hover:text-white hover:border-transparent
            border-transparent hover:bg-red-500 text-base`}
      loading={post}
    >
      حذف{failure && " !"}
    </Button>
  );
};

export default DeleteCodeButton;
