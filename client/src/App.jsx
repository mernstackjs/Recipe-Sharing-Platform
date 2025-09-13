import { Route, Routes } from "react-router";
import RecipetPage from "./pages/recipet";

export default function App() {
  return (
    <div className="p-5">
      <Routes>
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/recipe" element={<RecipetPage />} />
      </Routes>
    </div>
  );
}
