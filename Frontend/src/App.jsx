import "./App.css";
import AllRouter from "./Routes/AllRouter";
import HeaderOffers from "./Components/HeaderOffers";
import Header from "./Components/Header";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import BackToTop from "./Components/BackToTop";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <HeaderOffers />
      <Header />
      <Navbar />
      <AllRouter />
      <Footer />
      <BackToTop />


      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
}

export default App;
