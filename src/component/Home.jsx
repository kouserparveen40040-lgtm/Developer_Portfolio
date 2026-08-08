import React, { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";

import heroImg from "../img/hero-img.jpg";
import profileImg from "../img/profile-img.jpg";

import hotel from "../img/portfolio/app-1.jpg";
import burger from "../img/portfolio/app-2.jpg";
import icecream from "../img/portfolio/app-3.jpg";
import restaurant from "../img/portfolio/product-1.jpg";




/* SERVICES */
const services = [
  { icon: "bi-activity", title: ".NET", description: "Powerful framework for scalable applications" },
  { icon: "bi-broadcast", title: "PHP", description: "Dynamic websites and backend systems" },
  { icon: "bi-easel", title: "Angular", description: "Modern frontend framework" },
  { icon: "bi-bounding-box-circles", title: "MERN Stack", description: "MongoDB Express React Node" },
  { icon: "bi-calendar4-week", title: "Flutter", description: "Cross platform mobile development" },
  { icon: "bi-chat-square-text", title: "Marketing", description: "Digital growth & marketing" },

  { icon: "bi-activity", title: "Next.js", description: "React framework for production apps" },
  { icon: "bi-broadcast", title: "React.js", description: "Frontend library for UI development" },
  { icon: "bi-easel", title: "Laravel", description: "PHP backend framework" }
];

/* SKILLS */
const skills = [
  { name: "HTML", value: 95 },
  { name: "CSS", value: 90 },
  { name: "JavaScript", value: 85 },
  { name: "React", value: 80 },
  { name: "Bootstrap", value: 75 }
];

/* PORTFOLIO */
const portfolioItems = [
  { title: "Hotel Management", category: "hotel", img: hotel, desc: "Modern hotel system" },
  { title: "Burger Website", category: "burger", img: burger, desc: "Fast food website" },
  { title: "Ice Cream Shop", category: "icecream", img: icecream, desc: "Ice cream shop UI" },
  { title: "Restaurant Website", category: "restaurant", img: restaurant, desc: "Restaurant system" }
];

function Home() {
  const typedRef = useRef(null);
  const [filter, setFilter] = useState("all");

  const filteredItems =
    filter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  /* Typed.js */
  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["React Developer", "Frontend Designer", "MERN Developer"],
      typeSpeed: 60,
      backSpeed: 40,
      loop: true
    });

    return () => typed.destroy();
  }, []);

  /* AOS */
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(rgba(223, 215, 215, 0.6),rgba(0,0,0,.6)),url(${heroImg})`,
          backgroundSize: "cover",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white"
        }}
      >
        <div>
          <h1 style={{ fontSize: "60px" }}>I am Kouser Parveen</h1>
          <span ref={typedRef} style={{ fontSize: "30px", color: "#cc12f1" }} />

          <br />

          <button
            style={{
              marginTop: "25px",
              padding: "12px 30px",
              borderRadius: "30px",
              border: "none",
              background: "#cc12f1",
              color: "white"
            }}
          >
            Hire Me
          </button>
        </div>
      </section>

      {/* ABOUT */}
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
                  </div>-
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "100px 20px", background: "#f7f7f7" }}>
        <div className="container text-center">
          <h1>My Services</h1>

          <div className="row mt-4">
            {services.map((s, i) => (
              <div className="col-lg-4 mb-4" key={i}>
                <div style={{ background: "#fff", padding: "25px", borderRadius: "20px" }}>
                  <i className={`bi ${s.icon}`} style={{ fontSize: "40px", color: "#cc12f1" }} />
                  <h4>{s.title}</h4>
                  <p>{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
  <section
style={{
  padding: "100px 20px",
  background:
    "linear-gradient(135deg, #000000 0%, #140019 60%, rgba(204,18,241,0.18) 100%)",
  marginBottom: "100px"
}}
>
        <div className="container">

          <h1
            style={{
              color: "white",
              textAlign: "center",
              marginBottom: "30px"
            }}
          >
            My Portfolio
          </h1>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              marginBottom: "50px",
              flexWrap: "wrap"
            }}
          >
            {[
              "all",
              "hotel",
              "burger",
              "icecream",
              "restaurant"
            ].map((btn) => (

              <button
                key={btn}
                onClick={() => setFilter(btn)}
                style={{
                  padding: "10px 25px",
                  border: "none",
                  borderRadius: "30px",
                  cursor: "pointer",
                  transition: ".4s",
                  background:
                    filter === btn
                      ? "#ea12f1"
                      : "#111",
                  color: "white"
                }}
              >
                {btn}
              </button>

            ))}
          </div>

          <div className="row">

            {filteredItems.map((item, index) => (

              <div
                className="col-lg-3 col-md-6 mb-4"
                key={index}
              >
                <div
                  style={{
                    background: "#111",
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow:
                      "0 5px 20px rgba(0,0,0,.5)",
                    transition: ".5s"
                  }}
                >
                  <img
                    src={item.img}
                    alt=""
                    style={{
                      width: "100%",
                      height: "250px",
                      objectFit: "cover"
                    }}
                  />

                  <div
                    style={{
                      padding: "20px"
                    }}
                  >
                    <h3
                      style={{
                        color: "#e612f1"
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        color: "#ddd"
                      }}
                    >
                      {item.desc}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* contact*/}
       <section
            id="contact"
            style={{
              background: "#fefefe",
              padding: "100px 20px"
            }}
          >
            <div className="container">
      
              {/* TITLE */}
              <motion.div
                className="text-center mb-5"
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 style={{ color: "#e612f1", fontWeight: "bold" }}>
                  Send Your Message
                </h2>
      
                <p style={{ color: "#070707" }}>
                  Feel free to contact me for any React / Web development work
                </p>
              </motion.div>
      
              <div className="row g-4">
      
                {/* LEFT FORM */}
                <motion.div
                  className="col-lg-7"
                  initial={{ opacity: 0, x: -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  <div
                    style={{
                      background: "#050505",
                      padding: "30px",
                      borderRadius: "15px",
                      boxShadow: "0 10px 30px rgba(0,0,0,.3)"
                    }}
                  >
      
                    <div className="row g-3">
      
                      {/* INPUTS */}
                      {["Your Name", "Your Email", "Subject"].map((ph, i) => (
                        <div className="col-md-12" key={i}>
                          <motion.input
                            placeholder={ph}
                            className="form-control"
                            whileFocus={{ scale: 1.02 }}
                            style={{
                              background: "#fff",
                              border: "1px solid #eee",
                              padding: "12px"
                            }}
                          />
                        </div>
                      ))}
      
                      <div className="col-md-12">
                        <motion.textarea
                          rows="6"
                          placeholder="Message"
                          className="form-control"
                          whileFocus={{ scale: 1.02 }}
                          style={{
                            background: "#fff",
                            border: "1px solid #eee",
                            padding: "12px"
                          }}
                        />
                      </div>
      
                      <div className="col-md-12">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            background: "#e612f1",
                            border: "none",
                            padding: "12px 30px",
                            color: "white",
                            borderRadius: "30px",
                            fontWeight: "bold",
                            boxShadow: "0 0 20px rgba(230,18,241,.4)"
                          }}
                        >
                          Send Message
                        </motion.button>
                      </div>
      
                    </div>
                  </div>
                </motion.div>
      
                {/* RIGHT INFO */}
                <motion.div
                  className="col-lg-5"
                  initial={{ opacity: 0, x: 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  <div
                    style={{
                      background: "#040404",
                      padding: "30px",
                      borderRadius: "15px",
                      color: "white",
                      height: "100%",
                      boxShadow: "0 10px 30px rgba(0,0,0,.3)"
                    }}
                  >
                    <h4 style={{ color: "#e612f1" }}>
                      Contact Details
                    </h4>
      
                    <p>📍 Model Colony Karachi</p>
                    <p>📞 +92 3030466514</p>
                    <p>📧 umer4040445@gmail.com</p>
      
                    <hr style={{ borderColor: "#444" }} />
      
                    <p style={{ color: "#ccc" }}>
                      I usually respond within 24 hours.
                      Let's build something amazing 🚀
                    </p>
      
                    <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                      {["facebook", "instagram", "linkedin", "github"].map((i, idx) => (
                        <motion.a
                          key={idx}
                          href="#"
                          whileHover={{ y: -5, scale: 1.1 }}
                          style={{
                            width: "40px",
                            height: "40px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            background: "#090909",
                            borderRadius: "50%",
                            color: "#e612f1",
                            textDecoration: "none"
                          }}
                        >
                          <i className={`bi bi-${i}`}></i>
                        </motion.a>
                      ))}
                    </div>
      
                  </div>
                </motion.div>
      
              </div>
            </div>
          </section>

       
    </>
  );
}

export default Home;