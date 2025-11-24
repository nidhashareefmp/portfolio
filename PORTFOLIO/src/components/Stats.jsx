import React, { useEffect, useRef, useState } from "react";
import "./styles/Stats.css";

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0]);
  const statsRef = useRef();

  const stats = [
    { label: "Projects", value: 15 },
    { label: "Mocks Attended", value: 8 },
    { label: "Mini Tasks", value: 40 },
  ];

  // Animate count-up
  const animateValue = (start, end, duration, index) => {
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      const current = Math.floor(progress * (end - start) + start);

      setCounts((prev) => {
        const updated = [...prev];
        updated[index] = current;
        return updated;
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);

          stats.forEach((item, index) => {
            animateValue(0, item.value, 1500, index);
          });
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(statsRef.current);
  }, [isVisible]);

  return (
    <section className="stats-section" id="Stats" ref={statsRef}>

      {/* COUNT-UP SECTION */}
     <div className="stats-container">
  {stats.map((item, index) => (
    <div className="stat-card" key={index}>
      <h2>{counts[index]}</h2>

      {item.label === "Projects" || item.label === "Mini Tasks" ? (
        <a 
          href="https://github.com/nidhashareefmp" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ textDecoration: "underline", color: "inherit" }}
        >
          <p className="clickable-project">{item.label}</p>
        </a>
      ) : (
        <p>{item.label}</p>
      )}
    </div>
  ))}
</div>





      {/* ⭐ QUALIFICATION SECTION */}
      <div className="qualification-box">
        <h2>My Qualification</h2>
        <p>BSc Computer Science — Calicut University —  2022-2025</p>
        <p>MERN Stack Development — Techolas Technologies  — Intern</p>
      </div>

    </section>
  );
};

export default Stats;
