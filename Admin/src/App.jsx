import { BrowserRouter } from "react-router-dom";
import "./App.css";
import AdminPanel from "./pages/AdminPanel";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <BrowserRouter>
        <AdminPanel />
      </BrowserRouter>

      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
}

export default App;
