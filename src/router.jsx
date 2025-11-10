import Homepage from "./pages/homepage/Homepage";
import Layout from "./pages/Layout";
import { createBrowserRouter } from "react-router-dom";
import Favoritos from "./pages/FavoritoPage/FavoritoPage"
import EmAlta from "./pages/emalta/EmAlta";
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
        {
        path: "/emAlta",
        element: <EmAlta/>
      },
    ],
  },
]);

export default router;
