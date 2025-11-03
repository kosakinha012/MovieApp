import Homepage from "./pages/homepage/Homepage";
import Layout from "./pages/Layout";
import { createBrowserRouter } from "react-router-dom";
import Favoritos from "./pages/FavoritoPage/FavoritoPage"
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
      {
        path: "/favoritos",
        element: <Favoritos/>
      },
    ],
  },
]);

export default router;
