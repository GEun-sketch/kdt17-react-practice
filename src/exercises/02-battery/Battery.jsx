import { useState, useRef } from "react";
import "./Battery.css";

function Battery() {
  // State 및 Ref 선언
  const chargeCount = useRef(0);
  const lastchargeCount = useRef(null);
  const timerId = useRef(null);
  const [level, setLevel] = useState(40);
  const [record, setRecord] = useState(null);
  const [isOn, setIsOn] = useState(false);
  const [lastRecord, setLastRecord] = useState(null);
  const [history, setHistory] = useState([]);
  let message = "배터리 충전이 필요합니다.";
  if (level === 0) {
    message = "배터리가 방전되었습니다.";
  } else if (level <= 20) {
    message = "배터리가 부족합니다.";
  } else if (level <= 50) {
    message = "배터리 충전이 필요합니다.";
  } else if (level <= 90) {
    message = "배터리 사용 가능";
  } else if (level === 100) {
    message = "충전이 완료되었습니다!";
  }

  const levelColor = level <= 20 ? "red" : level <= 50 ? "yellow" : "green";
  // 이벤트 핸들러 작성
  function levelChange(amount) {
    const next = level + amount;
    if (next < 0 || next > 100) return;

    if (amount > 0) {
      chargeCount.current += 1;
      lastchargeCount.current = level;

      setHistory([...history, `충전 ${level}%에서 ${next}%로 증가`]);
    } else {
      setHistory([...history, `사용 ${level}%에서 ${next}%로 감소`]);
    }

    setLevel(next);
    setRecord(null);
  }

  function recordCheck() {
    setRecord(chargeCount.current);
    setLastRecord(lastchargeCount.current);
  }

  function reset() {
    clearInterval(timerId.current);
    timerId.current = null;
    setIsOn(false);

    chargeCount.current = 0;
    lastchargeCount.current = null;
    setLevel(40);
    setRecord(null);
    setLastRecord(null);
    setHistory([]);
  }

  function timerStart() {
    if (timerId.current !== null) return;
    if (level <= 0) return;

    let remaining = level;
    setIsOn(true);
    setRecord(null);

    timerId.current = setInterval(() => {
      remaining -= 10;

      if (remaining <= 0) {
        remaining = 0;
        clearInterval(timerId.current);
        timerId.current = null;
        setIsOn(false);
      }

      setLevel(remaining);
    }, 10000);
  }

  function timerCancle() {
    clearInterval(timerId.current);
    timerId.current = null;
    setIsOn(false);
    setRecord(null);
  }

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{level}</strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div className={`battery-cells ${levelColor}`}>
                {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((value) => (
                  <span
                    key={value}
                    className={level >= value ? "cell active" : "cell"}
                  ></span>
                ))}
              </div>
            </div>
            <div className="battery-terminal"></div>
          </div>
          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <p className={`battery-message ${levelColor}`} aria-live="polite">
            {message}
          </p>
        </section>
        <div className="battery-actions">
          <button
            type="button"
            className="btn-use"
            onClick={() => levelChange(-10)}
            disabled={isOn}
          >
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>
          <button
            type="button"
            className="btn-charge"
            onClick={() => levelChange(10)}
            disabled={isOn}
          >
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>
        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={recordCheck}>
            충전 기록 확인
          </button>
          <button type="button" className="btn-reset" onClick={reset}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>
        <button
          type="button"
          className="power"
          aria-pressed={isOn}
          onClick={isOn ? timerCancle : timerStart}
        >
          {isOn ? "전원 끄기" : "전원 켜기"}
        </button>
        {record !== null && (
          <section className="record">
            <strong>누적 충전 {record}회</strong>
            <p>
              {lastRecord !== null
                ? `마지막 충전 직전 ${lastRecord}%`
                : "마지막 충전 기록이 없습니다."}
            </p>
            <ol>
              {history.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
}

export default Battery;
