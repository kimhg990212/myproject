import axios from "axios";

// 백엔드 포트 확인 후 해당 포트번호 입력
const API_BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// 메인 대시보드 통계 데이터 가져오기
export const fetchDashboardData = async (institutionName) => {
  try {
    // GET 방식으로 /dashboard/all-stats?institution=기관명 호출
    const response = await api.get("/dashboard/all-stats", {
      params: { institution: institutionName },
    });

    // 성공 시 백엔드에서 보낸 JSON 데이터를 반환
    return response.data;
  } catch (error) {
    console.error("대시보드 API 호출 중 에러 발생:", error);
    throw error;
  }
};
