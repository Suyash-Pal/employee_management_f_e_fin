import { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";

import Employees from "./pages/Employees";
import Attendance from "./pages/attendance";
import Salary from "./pages/salary";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";


function App() {
  const [view, setView] = useState("home");

  return (
    <>
      <Header />

      {view === "home" && <Home setView={setView} />}

      {view !== "home" && (
        <div className="app-layout">
          <Sidebar setView={setView} />

          <main className="content-area">
            {view === "employees" && <Employees setView={setView} />}
            {view === "attendance" && <Attendance setView={setView} />}
            {view === "salary" && <Salary setView={setView} />}
            <Footer />
          </main>
        </div>
      )}
    </>
  );
}


export default App;
