
import { createBrowserRouter } from "react-router";
import PublicLayout from "./layout/PublicLayout";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <PublicLayout/>,
        errorElement: <NotFound/>
    }
])