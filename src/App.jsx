import { useContext } from "react";
import DashboardPage from "./pages/DashboardPage";
import { AppContext } from "./context/AppContext";

function App() {
  const { darkMode } = useContext(AppContext);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen overflow-x-hidden bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
        <DashboardPage />
      </div>
    </div>
  );
}

export default App;
