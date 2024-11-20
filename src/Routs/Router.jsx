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
import Login from "../Pages/Login"
import Register from "../Pages/Register"
import PrivateRouter from "./PrivateRouter"
import MyProfile from "../layout/MyProfile"
import Error from "../layout/Error"
import Count from "../layouteComponents/Count"
import LearningWay from "../layouteComponents/LearningWay"


const Router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <Count />,
            },
        ],
    },
    {
        path: "/learning",
        element: <ParentLesson />,
        // loader: () => fetch('Lesson.json')
        loader: () => fetch('/OnlyLesson.json'),
    },
    {
        path: "/tutorial",
        element: <Tutorial />
    },
    {
        path: "/learning/:Lesson_no",
        element:
            <PrivateRouter>
                <ChildOfLesson />
            </PrivateRouter>,
        loader: () => fetch('/AllLesson.json')
    },
    {
        path: "/about",
        element: <AboutUs />
    },
    {
        path: "/profile",
        element:
            <PrivateRouter>
                <MyProfile />
            </PrivateRouter>
    },
    {
        path: "auth",
        element: <AuthLayout />,
        children: [
            {
                path: "/auth/login",
                element: <Login />
            },
            {
                path: "/auth/register",
                element: <Register />
            }
        ]
    },
    // {
    //     path: "*",
    //     element: <h1>Error</h1>
    // }
])

export default Router
