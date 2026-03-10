import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { CommunityPage } from "./pages/CommunityPage";
import { SustainabilityPage } from "./pages/SustainabilityPage";
import { TipsPage } from "./pages/TipsPage";
import { Layout } from "./components/Layout";
import { LanguageProvider } from "./context/LanguageContext";

function RootLayout() {
  return (
    <LanguageProvider>
      <Layout />
    </LanguageProvider>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "nachhaltigkeit", Component: SustainabilityPage },
      { path: "tipps", Component: TipsPage },
      { path: "gemeinschaft", Component: CommunityPage },
    ],
  },
]);
