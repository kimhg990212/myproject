import axios from "axios";

// Node backend 서버 주소
const API_BASE_URL = "http://localhost:5000";

// 직원 이탈 / 번아웃 예측 요청
export const predictEmployee = async (data) => {
  try {
    console.log("전송 데이터:", data);

    const response = await axios.post(`${API_BASE_URL}/predict`, data);

    console.log("API 응답:", response.data);

    return response.data;
  } catch (error) {
    console.error("예측 API 오류:", error);

    if (error.response) {
      console.error("서버 응답:", error.response.data);
    }

    throw error;
  }
};
