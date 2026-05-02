import { createBrowserRouter } from "react-router";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ContactPage from "./Pages/ContactPage";

export const router = createBrowserRouter([
    {
        path:"/",
        Component: HomePage
    },
    {
        path:"/about",
        Component: AboutPage
    },
    {
        path:"/contact",
        Component: ContactPage
    }

])