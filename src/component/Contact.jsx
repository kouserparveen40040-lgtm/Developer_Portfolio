import React from "react";
import { motion } from "framer-motion";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";


function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: "#fefefe",
        padding: "100px 20px",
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
                boxShadow: "0 10px 30px rgba(0,0,0,.3)",
              }}
            >
              <div className="row g-3">
                {["Your Name", "Your Email", "Subject"].map((ph, i) => (
                  <div className="col-md-12" key={i}>
                    <motion.input
                      placeholder={ph}
                      className="form-control"
                      whileFocus={{ scale: 1.02 }}
                      style={{
                        background: "#fff",
                        border: "1px solid #eee",
                        padding: "12px",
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
                      padding: "12px",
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
                      boxShadow: "0 0 20px rgba(230,18,241,.4)",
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
                boxShadow: "0 10px 30px rgba(0,0,0,.3)",
              }}
            >
              <h4 style={{ color: "#e612f1" }}>Contact Details</h4>

              <p>📍 Model Colony Karachi</p>
              <p>📞 +92 3030466514</p>
              <p>📧 umer4040445@gmail.com</p>

              <hr style={{ borderColor: "#444" }} />

              <p style={{ color: "#ccc" }}>
                I usually respond within 24 hours. Let's build something amazing 🚀
              </p>

              {/* SOCIAL LINKS (FIXED) */}
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <a
                  href="https://www.linkedin.com/in/kouser-parveen-01273a3a9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#090909",
                    borderRadius: "50%",
                    color: "#e612f1",
                    textDecoration: "none",
                  }}
                >
                  <i className="bi bi-linkedin"></i>
                </a>

                <a
                  href="https://github.com/kouserparveen162-byte"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#090909",
                    borderRadius: "50%",
                    color: "#e612f1",
                    textDecoration: "none",
                  }}
                >
                  <i className="bi bi-github"></i>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;