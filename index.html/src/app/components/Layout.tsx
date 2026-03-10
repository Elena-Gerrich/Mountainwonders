import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { ScrollToTop } from "./ScrollToTop";
import { ScrollToTopButton } from "./ScrollToTopButton";

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ScrollToTop />
      <Navigation />
      <main id="main-content" className="focus:outline-none" tabIndex={-1}>
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300">
            © 2026 Mountain Wonders. Gemeinsam für nachhaltigen Bergtourismus.
          </p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <ScrollToTopButton />
    </div>
  );
}