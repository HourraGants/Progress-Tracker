import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import ExerciseDetailPage from "./pages/ExerciseDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/exercises/:exerciseId"
        element={<ExerciseDetailPage />}
      />
    </Routes>
  );
}

export default App;