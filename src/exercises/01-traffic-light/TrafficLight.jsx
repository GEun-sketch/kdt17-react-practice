import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  // 상태 및 이벤트 함수 작성
  const [currentLight, setCurrentLight] = useState("red");

  function changeLight() {
    if (currentLight === "red") {
      setCurrentLight("yellow");
    } else if (currentLight === "yellow") {
      setCurrentLight("green");
    } else if (currentLight === "green") {
      setCurrentLight("red");
    }
  }

  function previousLight() {
    if (currentLight === "green") {
      setCurrentLight("yellow");
    } else if (currentLight === "yellow") {
      setCurrentLight("red");
    } else if (currentLight === "red") {
      setCurrentLight("green");
    }
  }

  function resetLight() {
    setCurrentLight("red");
  }

  return (
    <main className={`traffic-app ${currentLight}`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div
          className={`light red ${currentLight === "red" ? "active" : ""}`}
        ></div>
        <div
          className={`light yellow ${currentLight === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${currentLight === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className={`message ${currentLight}`}>
        {currentLight === "red"
          ? "멈추세요!"
          : currentLight === "yellow"
            ? "주의하세요!"
            : "출발하세요!"}
      </p>

      <div className="actions">
        <button type="button" className="button" onClick={changeLight}>
          신호 변경하기
        </button>
        <button type="button" className="button" onClick={previousLight}>
          이전 신호로 돌아가기
        </button>
        <button type="button" className="button" onClick={resetLight}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
