import { createBrowserRouter } from "react-router-dom"
import Home from "../layout/Home"
import StartLearning from "../Pages/ParentLesson"
import Tutorial from "../Pages/Tutorial"
import StartLearningDetails from "../Pages/ChildOfLesson"
import AllLearning from "../Pages/ChildOfLessonStyling"
import ParentLesson from "../Pages/ParentLesson"
import ChildOfLesson from "../Pages/ChildOfLesson"
import AboutUs from "../layout/AboutUs"
import AuthLayout from "../layout/AuthLayout"


const Router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/learning",
        element: <ParentLesson />,
        // loader: () => fetch('Lesson.json')
        loader: () => fetch('OnlyLesson.json'),
    },
    {
        path: "/tutorial",
        element: <Tutorial />
    },
    {
        path: "/learning/:Lesson_no",
        element: <ChildOfLesson />,
        loader: () => fetch('AllLesson.json')
    },
    {
        path: "/about",
        element: <AboutUs />
    },
    {
        path: "auth",
        element: <AuthLayout />,
        children: [
            {
                path: "/auth/login",
                element: <h1>Login</h1>
            },
            {
                path: "/auth/register",
                element: <h1>Register</h1>
            }
        ]
    },
    {
        path: "*",
        element: <h1>Error</h1>
    }
])

export default Router
