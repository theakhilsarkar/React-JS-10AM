import "./App.css";
import { Link, Routes, Route } from "react-router";
import SignIn from "./pages/auth/SignIn/SignIn";

function App() {
  return (
    <>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/" element={<SignIn />} />
      </Routes>
    </>
  );
}

export default App;
