import { createBrowserRouter, RouterProvider } from "react-router-dom";
//page/loyout
import MainLoyoput from "./layout/MainLoyoput";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";

function App() {
  const rooter = createBrowserRouter([
    {
      path: "/",
      element: <MainLoyoput />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/quiz/:title",
          element: <Quiz />,
        },
      ],
    },
  ]);

  return <RouterProvider router={rooter} />;
}

export default App;
