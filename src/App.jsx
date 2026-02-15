import { Route, Routes } from "react-router-dom";
import Wallets from "./components/Wallets";
import Home from "./pages/Home";
import Footer from "./pages/Footer";
import BuyButton from "./components/BuyButton";
import FloatingWojaks from "./components/FloatingWojaks";
import Hscroll from "./pages/Hscroll";
import Token from "./pages/Token";
import AppLinks from "./pages/AppLinks";
import Punch from "./pages/Punch";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <div
              className="min-h-screen"
              style={{ background: "var(--bg-main)" }}
            >
              <Home />
              <Hscroll />
              <Token />
              <AppLinks />
              <Punch />
              <Footer />
            </div>
          }
        />

        {/* Web route (no Navbar) */}
        <Route path="/wallets" element={<Wallets />} />
      </Routes>
      <FloatingWojaks />
      <BuyButton />
    </>
  );
}

export default App;
