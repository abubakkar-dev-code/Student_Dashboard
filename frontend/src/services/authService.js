import api from "../config/api";

 const addStudent = async (data) => {
  const response = await api.post("/student", data);
  return response;
};
 const getStudentsData = async () => {
  const response = await api.get("/student");
  return response;
};
export default{addStudent,getStudentsData}