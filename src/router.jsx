
import { createBrowserRouter } from "react-router";
import PublicLayout from "./layout/PublicLayout";
import NotFound from "./pages/NotFound";
import { BookingPage } from "./pages/BookingPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <PublicLayout/>,
        errorElement: <NotFound/>
    },
    {
        path: 'booking',
        element: <BookingPage/>
    }
])