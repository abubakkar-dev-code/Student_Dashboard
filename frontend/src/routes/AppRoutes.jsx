import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashBoard from "../pages/DashBoard";
import EnrolledStudents from "../pages/EnrolledStudents";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<DashBoard />} />
      <Route path="students" element={<EnrolledStudents />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
