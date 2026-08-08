import React, { useEffect } from "react";
import profileImg from "../img/profile-img.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

function AboutPage() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const skills = [
    { name: "HTML", value: 100 },
    { name: "CSS", value: 90 },
    { name: "JavaScript", value: 75 },
    { name: "Photoshop", value: 55 },
  ];

  return (
     <section
        style={{
          padding: "100px 20px",
          background: "#f8f3f3",
          color: "white"
        }}
        data-aos="fade-up"
      >
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-5 text-center">
              <img
                src={profileImg}
                alt=""
                style={{
                  width: "280px",
                  height: "280px",
                  borderRadius: "50%",
                  border: "5px solid #cc12f1",
                  objectFit: "cover",
                  boxShadow: "0 0 25px #cc12f1"
                }}
              />
            </div>

            <div className="col-lg-7">
              <h1 style={{ color: "#cc12f1" }}>About Me</h1>

              <p style={{ color: "#0e0d0d", lineHeight: "28px" }}>
                I am a passionate React Developer who builds modern,
                responsive and user-friendly web applications using
                React, Node.js and MongoDB.
              </p>

              <br />

              {skills.map((skill, i) => (
                <div key={i} style={{ marginBottom: "15px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>{skill.name}</span>
                    <span>{skill.value}%</span>
                  </div>

                  <div
                    style={{
                      height: "10px",
                      background: "#222",
                      borderRadius: "10px"
                    }}
                  >
                    <div
                      style={{
                        width: `${skill.value}%`,
                        height: "100%",
                        background: "#cc12f1",
                        borderRadius: "10px"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
  );
}

export default AboutPage;
