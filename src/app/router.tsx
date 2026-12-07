
import type { RouteObject } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";
import LandingPage from "../pages/LandingPage";
import LearningPathPage from "../pages/LearningPathPage";
import ModulePage from "../pages/ModulePage";
import LessonPage from "../pages/LessonPage";
import SettingsPage from "../pages/SettingsPage";
import RetentionPage from "../pages/RetentionPage";
import ErrorPage from "../pages/ErrorPage";
import Case001Page from "../features/case-001/Case001Page";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <LandingPage />
      },
      {
        path: "learning-path",
        element: <LearningPathPage />
      },
      {
        path: "modules/:moduleId",
        element: <ModulePage />
      },
      {
        path: "lessons/:lessonId",
        element: <LessonPage />
      },
      {
        path: "settings",
        element: <SettingsPage />
      },
      {
        path: "retention",
        element: <RetentionPage />
      },
      {
        path: "cases/001",
        element: <Case001Page />
      }
    ]
  }
];
