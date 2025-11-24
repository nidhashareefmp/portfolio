import React, { useEffect, useRef, useState } from "react";
import "./styles/Stats.css";

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef();

  const stats = [
    { label: "Projects", value: 25 },
    { label: "Mocks Attended", value: 40 },
    { label: "Mini Tasks", value: 18 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.5 }
    );
    observer.observe(statsRef.current);
  }, []);

  return (
    <section className="stats-section" ref={statsRef}>
      <div className="stats-container">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <h2>{isVisible ? item.value : 0}</h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
