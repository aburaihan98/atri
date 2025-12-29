import { Outlet, useLocation } from "react-router-dom";
import "./App.css";
import NavBar from "./components/shared/NavBar";
import Footer from "./components/shared/Footer";
import ScrollToTop from "./components/common/ScrollToTop";

function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/marketing-agency";

  return (
    <div className="relative overflow-hidden">
      <ScrollToTop />
      <div className="relative z-10">
        {!hideNavbar && <NavBar />}
        <main className="pt-[80px] sm:pt-[90px] lg:pt-[127px]">
          <Outlet></Outlet>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
