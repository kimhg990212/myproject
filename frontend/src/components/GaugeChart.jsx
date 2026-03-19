import { useMemo } from "react";
import ReactECharts from "echarts-for-react";

function GaugeChart({ value = 0, title }) {
  const safeValue = Number(value) || 0;

  const subtitle = title === "Attrition Risk" ? "퇴사 위험도" : "번아웃 위험도";

  const averageText = `${(safeValue / 10).toFixed(1)}M`;

  const getValueColor = (val) => {
    if (val >= 70) return "#d32f2f";
    if (val >= 40) return "#f57c00";
    return "#222222";
  };

  const valueColor = getValueColor(safeValue);

  const option = useMemo(
    () => ({
      series: [
        {
          type: "gauge",
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 100,
          radius: "112%",
          center: ["50%", "74%"],

          axisLine: {
            lineStyle: {
              width: 30,
              color: [
                [0.33, "#c8e89a"],
                [0.66, "#95cd4c"],
                [1, "#4f8b42"],
              ],
            },
          },

          pointer: {
            show: true,
            icon: "path://M-12 0 L12 0 L4 -18 L0 -120 L-4 -18 Z",
            length: "76%",
            width: 18,
            offsetCenter: [0, "8%"],
            itemStyle: {
              color: "#1f1f1f",
            },
          },

          progress: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          anchor: { show: false },

          title: {
            show: false,
          },

          detail: {
            show: false,
          },

          data: [
            {
              value: safeValue,
              name: title,
            },
          ],
        },
      ],
    }),
    [safeValue, title],
  );

  return (
    <div className="gaugeWrapper">
      <div className="gaugeTitle">{title}</div>
      <div className="gaugeSubtitle">[{subtitle}]</div>

      <ReactECharts
        option={option}
        style={{ width: "100%", height: "260px" }}
        notMerge={true}
        lazyUpdate={true}
      />

      <div className="gaugeScoreBox">
        <div className="gaugeScoreLabel" style={{ color: valueColor }}>
          Average
        </div>
        <div className="gaugeScoreValue" style={{ color: valueColor }}>
          {averageText}
        </div>
      </div>
    </div>
  );
}

export default GaugeChart;
