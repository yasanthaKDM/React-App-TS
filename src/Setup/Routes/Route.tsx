import { createBrowserRouter } from "react-router-dom";
import App from "../../App";
import { HomePage } from "../../Pages/HomePage/HomePage";
import { MyProfilePage } from "../../Pages/MyProfile/MyProfile";

export const router = createBrowserRouter([{
    path: "/",
    element: <App/>,
    children: [
        {path: "/", element: <HomePage title="Home Page"/>},
        {path: "/my-profile", element: <MyProfilePage title="My Profile Page"/>},
    ]
}])