import { FC } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Routes from "./Routing";

const App: FC = () => {
  return (
    <>
      <RouterProvider router={createBrowserRouter(Routes)}></RouterProvider>
    </>
  );
};

export default App;
