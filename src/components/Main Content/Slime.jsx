import { useState } from "react";

function Slime() {
  const [message, setMessage] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;

    setPosition({ x, y });
  }

  function resetPosition() {
    setPosition({ x: 0, y: 0 });
  }

  function handleClick() {
    setMessage(true);

    setTimeout(() => {
      setMessage(false);
    }, 2000);
  }

  return (
    <div
      className="relative w-full max-w-96 h-96 flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPosition}
    >
      {message && (
        <div className="absolute top-4 bg-cyan-300 text-slate-900 px-5 py-2 rounded-xl font-semibold shadow-lg animate-bounce z-20">
          Nice to meet you! 💙
        </div>
      )}

      <span className="bubble bubble1"></span>
      <span className="bubble bubble2"></span>
      <span className="bubble bubble3"></span>
      <span className="bubble bubble4"></span>

      <div className="absolute w-72 h-72 bg-cyan-400 blur-3xl opacity-30 rounded-full"></div>

      <div
        onClick={handleClick}
        className="slime"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div className="eye left-eye"></div>
        <div className="eye right-eye"></div>

        <div className="mouth"></div>

        <div className="shine"></div>
      </div>
    </div>
  );
}

export default Slime;