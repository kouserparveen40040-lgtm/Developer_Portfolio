import React from "react";
import { Link } from "react-router-dom";




const services = [
  {
    icon: "bi-activity",
    title: ".NET",
    description:
      ".NET ek powerful framework hai jo secure, scalable aur high-performance applications banane ke liye use hota hai.",
  },
  {
    icon: "bi-broadcast",
    title: "PHP",
    description:
      "PHP ek powerful server-side scripting language hai jo dynamic websites aur applications banane ke liye use hoti hai.",
  },
  {
    icon: "bi-easel",
    title: "Angular",
    description:
      "Angular ek frontend framework hai jo scalable single-page applications banata hai.",
  },
  {
    icon: "bi-bounding-box-circles",
    title: "MERN Stack",
    description:
      "MongoDB, Express.js, React.js aur Node.js ka complete full-stack solution.",
  },
  {
    icon: "bi-calendar4-week",
    title: "Flutter",
    description:
      "Flutter Android aur iOS apps ke liye ek fast UI framework hai.",
  },
  {
    icon: "bi-chat-square-text",
    title: "Social Media Marketing",
    description:
      "Brands ki online growth aur engagement improve karne ke liye use hota hai.",
  },

  // ✅ NEW 3 CARDS ADDED
  {
    icon: "bi-code-slash",
    title: "React.js",
    description:
      "React.js ek modern frontend library hai jo fast aur interactive UI banati hai.",
  },
  {
    icon: "bi-database",
    title: "Node.js",
    description:
      "Node.js server-side JavaScript runtime hai jo fast backend development ke liye use hota hai.",
  },
  {
    icon: "bi-git",
    title: "Git & GitHub",
    description:
      "Version control system jo code manage aur collaboration ke liye use hota hai.",
  },
];

function Services() {
  return (
    <>
      <section
        id="services"
        style={{
          padding: "100px 20px",
          background: "#f8f9fa",
        }}
      >
        <div className="container">

          <div
            style={{
              textAlign: "center",
              marginBottom: "50px",
            }}
          >
            <h1>My Services</h1>
            <p>Technologies & services I work with</p>
          </div>

          <div className="row">

            {services.map((service, index) => (

              <div
                className="col-lg-4 col-md-6 mb-4"
                key={index}
                style={{
                  animation:
                    index % 2 === 0
                      ? "leftToRight 1.5s ease"
                      : "rightToLeft 1.5s ease",
                }}
              >

                <div
                  style={{
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "20px",
                    textAlign: "center",
                    height: "100%",
                    cursor: "pointer",
                    transition: ".4s",
                    boxShadow:
                      "0px 5px 15px rgba(0,0,0,.1)"
                  }}

                  onMouseOver={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-10px) scale(1.03)";

                    e.currentTarget.style.boxShadow =
                      "0px 15px 25px rgba(0,0,0,.2)";
                  }}

                  onMouseOut={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0px)";

                    e.currentTarget.style.boxShadow =
                      "0px 5px 15px rgba(0,0,0,.1)";
                  }}
                >

                  <div
                    style={{
                      fontSize: "45px",
                      color: "#cc12f1",
                      marginBottom: "15px",
                    }}
                  >
                    <i className={`bi ${service.icon}`}></i>
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                </div>

              </div>

            ))}

          </div>
        </div>
      </section>

      <style>
        {`
          @keyframes leftToRight{
            from{
              opacity:0;
              transform:translateX(-100px);
            }

            to{
              opacity:1;
              transform:translateX(0);
            }
          }

          @keyframes rightToLeft{
            from{
              opacity:0;
              transform:translateX(100px);
            }

            to{
              opacity:1;
              transform:translateX(0);
            }
          }
        `}
      </style>
    </>
  );
}

export default Services;