import { createBrowserRouter } from "react-router-dom"
import Home from "../layout/Home"
import StartLearning from "../Pages/ParentLesson"
import Tutorial from "../Pages/Tutorial"
import StartLearningDetails from "../Pages/ChildOfLesson"
import AllLearning from "../Pages/ChildOfLessonStyling"
import ParentLesson from "../Pages/ParentLesson"
import ChildOfLesson from "../Pages/ChildOfLesson"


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
    }
])

export default Router
