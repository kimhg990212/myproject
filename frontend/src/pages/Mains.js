import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
// import { fetchDashboardData } from "../api/DashboardApi"; // DB 연결시 사용

import Header from "./Header";
import Footer from "./Footer";
import "../css/Main.css";
import "../css/Header.css";
import "../css/Footer.css";

import Forecast from "./Forecast.jsx";
import SalaryCard from "../components/SalaryCard";
import RecruitmentGaugeCard from "../components/RecruitmentGaugeCard";
import WorkFlexibilityCard from "../components/WorkFlexibilityCard";
import HealthDiagnosisCard from "../components/HealthDiagnosisCard";
import RiskSignalCard from "../components/RiskSignalCard";
import AttritionRiskCard from "../components/AttritionRiskCard";

function Mains() {
  // ##### DB 연결시 아래 주석 처리된 부분으로 사용 #####
  // const [instInfo, setInstInfo] = useState({ name: "로딩 중...", type: "", ministry: "", region: "", size: "" });
  // const [salaryData, setSalaryData] = useState([]);
  // const [score, setScore] = useState(0);
  // const [flexDataTotal, setFlexDataTotal] = useState([]);
  // const [flexDataInst, setFlexDataInst] = useState([]);
  // const [healthData, setHealthData] = useState({ score: 0, grade: "-", status: "로딩 중" });
  // const [riskSignals, setRiskSignals] = useState([]);
  // const [attritionRisk, setAttritionRisk] = useState([]);

  // const FLEX_COLORS = ["#138f78", "#ff28ed", "#3b3db9", "#296619"];
  // const gaugeColor = ["#ff0000", "#048300", "#001aff"];

  // useEffect(() => {
  //   const loadData = async () => {
  //     try {
  //       const target = "한전KDN"; // 조회할 기관명
  //       const res = await fetchDashboardData(target);

  //       // 1. 기관 정보 매핑
  //       if (res.info && res.info.length > 0) {
  //         const info = res.info[0];
  //         setInstInfo({
  //           name: target,
  //           type: info["기관유형"],
  //           ministry: info["주무부처"],
  //           region: info["소재지"],
  //           size: info["임직원수"]
  //         });
  //       }

  //       // 2. 급여 데이터 매핑
  //       if (res.salary && res.salary.length > 0) {
  //         const s = res.salary[0];
  //         setSalaryData([
  //           { name: "전체 평균", amount: s["전체기관 직원 평균 보수"] },
  //           { name: "우리 기관", amount: s["직원 평균 보수"] }
  //         ]);
  //       }

  //       // 3. 채용경쟁력 점수
  //       if (res.hiring && res.hiring.length > 0) {
  //         setScore(res.hiring[0]["채용 경쟁력 점수"]);
  //       }

  //       // 4. 유연근무 비율
  //       if (res.ratio && res.ratio.length > 0) {
  //         const r = res.ratio[0];
  //         setFlexDataTotal([
  //           { name: "원격", value: r["전체기관 원격근무 비율"] },
  //           { name: "시차", value: r["전체기관 시간유연근무 비율"] },
  //           { name: "압축", value: r["전체기관 압축근무 비율"] },
  //           { name: "기타", value: 10 }
  //         ]);
  //         setFlexDataInst([
  //           { name: "원격", value: r["원격근무 비율"] },
  //           { name: "시차", value: r["시간유연근무 비율"] },
  //           { name: "압축", value: r["압축근무 비율"] },
  //           { name: "기타", value: 10 }
  //         ]);
  //       }

  //       // 5. 건강도 및 위험신호
  //       if (res.health && res.health.length > 0) {
  //         setHealthData({
  //           score: res.health[0]["조직 건강도 점수"],
  //           grade: res.health[0]["조직 건강도 수준"],
  //           status: "진단 완료"
  //         });
  //       }

  //       if (res.risk && res.risk.length > 0) {
  //         const signals = res.risk[0]["위험 신호 요약"].split(',').map((t, i) => ({
  //           id: i, text: t.trim(), type: i === 0 ? "title" : "detail"
  //         }));
  //         setRiskSignals(signals);
  //       }

  //       // 6. 퇴사 위험도 (리더님이 물어보신 핵심 수정 구간!)
  //       if (res.attrition && res.attrition.length > 0) {
  //         const mappedAttrition = res.attrition.map(item => ({
  //           // 백엔드 SQL에서 AS로 설정한 한글 키값을 사용합니다.
  //           quarter: item["분기"],
  //           // 숫자로 올 경우 %를 붙여주고, 이미 "22%" 형태라면 그대로 사용합니다.
  //           rate: typeof item["분기별 퇴사위험도"] === 'number'
  //                 ? `${(item["분기별 퇴사위험도"] * 100).toFixed(0)}%`
  //                 : item["분기별 퇴사위험도"]
  //         }));
  //         setAttritionRisk(mappedAttrition);
  //       }

  //     } catch (err) {
  //       console.error("데이터 로드 실패:", err);
  //     }
  //   };

  //   loadData();
  // }, []);

  // // 등급 정보 계산 함수
  // const getGradeInfo = (val) => {
  //   if (val >= 66.6) return { label: "A", color: "#001aff", bgColor: "#5f6fff" };
  //   if (val >= 33.3) return { label: "B", color: "#048300", bgColor: "#8aff86" };
  //   return { label: "C", color: "#ff0000", bgColor: "#ff5f5f" };
  // };
  // const gradeInfo = getGradeInfo(score);

  // ########### DB 연결시 여기까지 함수 호출 부분 ###########

  // ########### DB 연결전 샘플 데이터 사용 구간 ############
  // 1. 평균 임금 비교 차트 값 설정구간
  const salaryData = [
    { name: "전체 평균", amount: 4500 }, // 전체 공공기관 평균
    { name: "우리 기관", amount: 5000 }, // 로그인한 현재 기관
  ];

  // 2. 채용경쟁력 차트 값 설정 구간
  const [score, setScore] = useState(0);
  const dbValue = 76;
  useEffect(() => {
    setScore(dbValue); // 서버에서 데이터를 가져오는 시뮬레이션
  }, [score]);

  // 2. 채용경쟁력 차트 [등급 계산 함수]
  const getGradeInfo = (val) => {
    if (val >= 66.6)
      return { label: "A", color: "#001aff", bgColor: "#5f6fff" };
    if (val >= 33.3)
      return { label: "B", color: "#048300", bgColor: "#8aff86" };
    return { label: "C", color: "#ff0000", bgColor: "#ff5f5f" };
  };
  // 2. 채용경쟁력 차트 [게이지 배경 데이터]
  const gradeInfo = getGradeInfo(score);
  const gaugeColor = ["#ff0000", "#048300", "#001aff"];

  // 3. 유연근무 차트 값 설정 구간
  const flexDataTotal = [
    { name: "재택근무", value: 35 },
    { name: "시차출퇴근", value: 40 },
    { name: "압축근무", value: 15 },
    { name: "기타", value: 10 },
  ];
  const flexDataInst = [
    { name: "재택근무", value: 20 },
    { name: "시차출퇴근", value: 50 },
    { name: "압축근무", value: 20 },
    { name: "기타", value: 10 },
  ];
  const FLEX_COLORS = ["#138f78", "#ff28ed", "#3b3db9", "#296619"];

  // 하단 박스용 샘플 데이터 (DB 연동 시 객체값만 변경예정)
  // 4. 조직 건강도 진단
  const [healthData /*setHealthData*/] = useState({
    score: 78,
    grade: "A",
    status: "건강함",
  });

  // 5. 위험 신호 요약
  const [riskSignals /*setRiskSignals*/] = useState([
    { id: 1, text: "고위험 직원 비율 높음", type: "title" }, // 제목 스타일
    { id: 2, text: "최근 3개월 내 야근 빈도 20% 급증", type: "detail" }, // 일반 상세
    { id: 3, text: "조직 내 소통 지수 하락세 감지", type: "detail" },
  ]);

  // 6. 기관 평균 퇴사 위험도
  const [attritionRisk /*setAttritionRisk*/] = useState([
    { quarter: "1분기", rate: "22%" },
    { quarter: "2분기", rate: "15%" },
    { quarter: "3분기", rate: "10%" },
    { quarter: "4분기", rate: "35%" },
  ]);

  return (
    <div className="dashboard-container">
      <Header />
      <main className="dashboard-wrapper">
        <Routes>
          <Route path="forecast" element={<Forecast />} />
          <Route
            path="/"
            element={
              <>
                {/* 최상단: 기관 정보 바 */}
                <div className="top-nav">
                  <div className="inst-name">{"예) 기관명: 한전KDN"}</div>
                  <div className="inst-meta">
                    기관유형: 공기업 | 주무부처: 산업통상자원부 | 소재지: 전남
                    나주 | 임직원수: 2,500명
                  </div>
                </div>

                {/* 상단 차트 박스 영역 */}
                <section className="info-group">
                  <SalaryCard data={salaryData} />
                  <RecruitmentGaugeCard
                    score={score}
                    gradeInfo={gradeInfo}
                    gaugeColor={gaugeColor}
                  />
                  <WorkFlexibilityCard
                    totalData={flexDataTotal}
                    instData={flexDataInst}
                    colors={FLEX_COLORS}
                  />
                </section>

                {/* 하단 박스 영역 (내부 진단 및 예측) */}
                <section className="info-group">
                  <HealthDiagnosisCard data={healthData} />
                  <RiskSignalCard signals={riskSignals} />
                  <AttritionRiskCard data={attritionRisk} />
                </section>
              </>
            }
          />
          <Route path="/mains/*" element={<Navigate to="/mains" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
// ########## 여기까지 샘플 데이터 + return 값  ############

// ##########  DB 연결시 아래 return 값 사용  ############
// return (
//     <div className="dashboard-container">
//       <Header />
//       <main className="dashboard-wrapper">
//         <Routes>
//           <Route path="forecast" element={<Forecast />} />
//           <Route path="/" element={
//             <>
//               <div className="top-nav">
//                 <div className="inst-name">기관명: {instInfo.name}</div>
//                 <div className="inst-meta">
//                   기관유형: {instInfo.type} | 주무부처: {instInfo.ministry} |
//                   소재지: {instInfo.region} | 임직원수: {instInfo.size}
//                 </div>
//               </div>

//               <section className="info-group">
//                 <SalaryCard data={salaryData} />
//                 <RecruitmentGaugeCard score={score} gradeInfo={gradeInfo} gaugeColor={gaugeColor} />
//                 <WorkFlexibilityCard totalData={flexDataTotal} instData={flexDataInst} colors={FLEX_COLORS} />
//               </section>

//               <section className="info-group">
//                 <HealthDiagnosisCard data={healthData} />
//                 <RiskSignalCard signals={riskSignals} />
//                 <AttritionRiskCard data={attritionRisk} />
//               </section>
//             </>
//           } />
//           <Route path="/mains/*" element={<Navigate to="/mains" replace />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }

export default Mains;
