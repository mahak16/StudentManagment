import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import StudentList from "./components/StudentList";
import FullStudentList from "./pages/FullStudentList";
import NewStudent from "./components/NewStudent";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <Navbar totalStudents={30}/>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Dashboard />
              <StudentList />
            </>
          }
        />

        {/* Full student table page */}
        <Route path="/students" element={<FullStudentList />} />
      </Routes>
      <NewStudent/>
    </BrowserRouter>
  );
}

export default App;
