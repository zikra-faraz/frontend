import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";
import "./index.css";
import { YtDataContext } from "./context/contextApi";
import App from "./App.jsx";
import { Feed, SearchResult, VideoDetails } from "./components";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Feed />} />
      <Route path="searchResult/:searchQuery" element={<SearchResult />} />
      <Route path="video/:id" element={<VideoDetails />} />
    </Route>
  )
);
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <YtDataContext>
      <RouterProvider router={router} />
    </YtDataContext>
  </React.StrictMode>
);
