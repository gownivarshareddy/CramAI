
import API from "../api/axios";

export const uploadPDF = async (file) => {
  const formData = new FormData();

  formData.append("pdf", file);

  const response = await API.post(
    "/pdf/upload",
    formData
  );

  return response.data;
};

