import { useEffect, useRef } from "react";
import { useHistory } from "react-router-dom";
import logoImg from "assets/images/logos/Logoo.png";

export default function DashboardPage() {
  const history = useHistory();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const stars = [];
    const numStars = 200;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        speed: Math.random() * 0.5 + 0.1,
      });
    }

    function animate() {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, "#100c23");
      gradient.addColorStop(1, "#3344ac");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#fff";
      stars.forEach((star) => {
        star.y -= star.speed;
        if (star.y < 0) star.y = canvas.height;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        overflow: "hidden",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
        color: "#fff",
        background: "#100c23",
        position: "relative",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: "block", position: "absolute", top: 0, left: 0, zIndex: 0 }}
      />

      <div
        className="content"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          zIndex: 1,
          maxWidth: "80%",
        }}
      >
        <img
          src={logoImg}
          alt="Biometrix Logo"
          style={{
            width: "200px", // ممكن تعدلي الحجم حسب الحاجة
            height: "auto",
            display: "block",
            margin: "0 auto", // عشان تكون في المنتصف
          }}
        />
        <h1
          style={{
            fontSize: "3rem",
            margin: "10px 0",
            color: "#ffffff",
          }}
        >
          Is this land suitable for construction and farming?
        </h1>
        <p style={{ fontSize: "1.2rem", lineHeight: 1.5, color: "#d0d0ff" }}>
          The Biometrix project evaluates land suitability for agriculture, temperature, water
          availability, and density, determining whether a site is suitable for building or
          environmentally unsuitable.
        </p>

        <button
          onClick={() => history.push("/form")}
          type="button"
          style={{
            display: "inline-flex",
            justifyContent: "center",
            alignItems: "center",
            width: "13rem",
            height: "3rem",
            margin: "20px auto 0 auto",
            overflow: "hidden",
            backgroundSize: "300% 300%",
            backdropFilter: "blur(1rem)",
            borderRadius: "5rem",
            transition: "0.5s",
            animation: "gradient_301 5s ease infinite",
            border: "double 4px transparent",
            backgroundImage:
              "linear-gradient(#161a25, #161a25), linear-gradient(137.48deg, #89aaff 10%, #3344ac 45%, #100c23 67%, #161a25 87%)",
            backgroundOrigin: "border-box",
            backgroundClip: "content-box, border-box",
            fontFamily: '"Orbitron", sans-serif',
            color: "#fff",
            cursor: "pointer",
            position: "relative",
          }}
        >
          <strong style={{ zIndex: 2, fontFamily: '"Orbitron", sans-serif', fontSize: "12px", letterSpacing: "5px", textShadow: "0 0 4px white" }}>
            LAUNCH
          </strong>
          <div
            id="container-stars"
            style={{
              position: "absolute",
              zIndex: -1,
              width: "100%",
              height: "100%",
              overflow: "hidden",
              transition: "0.5s",
              backdropFilter: "blur(1rem)",
              borderRadius: "5rem",
            }}
          >
            <div
              id="stars"
              style={{
                position: "relative",
                background: "transparent",
                width: "200rem",
                height: "200rem",
              }}
            ></div>
          </div>
          <div
            id="glow"
            style={{
              position: "absolute",
              display: "flex",
              width: "12rem",
            }}
          >
            <div className="circle" style={{ position: "absolute", width: "30px", height: "30px", borderRadius: "50%", filter: "blur(2rem)", background: "rgba(137,170,255,0.5)", animation: "orbit 8s linear infinite" }}></div>
            <div className="circle" style={{ position: "absolute", width: "30px", height: "30px", borderRadius: "50%", filter: "blur(2rem)", background: "rgba(51,68,172,0.5)", animation: "orbit 10s linear infinite" }}></div>
          </div>
        </button>
      </div>

      {/* Animations keyframes (React inline doesn't support @keyframes directly; يمكن وضعها في App.css أو باستخدام styled-components) */}
      <style>
        {`
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        @keyframes gradient_301 {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        `}
      </style>
      <style>
        {`
          @keyframes orbit {
            from { transform: rotate(0deg) translateX(100px) rotate(0deg); }
            to { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
          }
          @keyframes gradient_301 {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          /* الكود الجديد اللي حبّيتي تضيفيه */
          .css-1std5id {
            display: none;
          }
          .css-v1a15b-MuiDrawer-docked .MuiDrawer-paper {
            display: none;
          }
        `}
      </style>
    </div>
  );
}
