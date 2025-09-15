import React, { useState, useRef } from "react";
import { Button } from "./ui/button";

interface WheelSegment {
  id: number;
  question: string;
  color: string;
  angle: number;
}

const wheelSegments: WheelSegment[] = [
  {
    id: 1,
    question: "一点点🤏",
    color: "#D8F1A0", // Light green
    angle: 0,
  },
  {
    id: 2,
    question: "请我喝 😝",
    color: "#FFA938", // OrangeD8F1A0
    angle: 45,
  },
  {
    id: 3,
    question: "50元 😍",
    color: "#FFE66D", // Yellow
    angle: 90,
  },
  {
    id: 4,
    question: "啥都没有略略略 😜",
    color: "#FF30B6", // Pink
    angle: 135,
  },
  {
    id: 5,
    question: "牧白手作 🥳",
    color: "#DAFFEF", // Light Blue
    angle: 180,
  },
  {
    id: 6,
    question: "喜茶 👀",
    color: "#8A9B68", // Green
    angle: 225,
  },
  {
    id: 7,
    question: "陈文鼎 😋",
    color: "#6987FF", // Dark Blue
    angle: 270,
  },
  {
    id: 8,
    question: "茶百道 🤩",
    color: "#EDE0FF", // Lavendar
    angle: 315,
  },
];

const confettiElements = [
  { emoji: "🎉", top: "10%", left: "15%" },
  { emoji: "✨", top: "20%", left: "85%" },
  { emoji: "🎊", top: "70%", left: "10%" },
  { emoji: "⭐", top: "15%", left: "70%" },
  { emoji: "🌟", top: "80%", left: "80%" },
  { emoji: "💫", top: "60%", left: "5%" },
  { emoji: "🎈", top: "25%", left: "90%" },
  { emoji: "🎭", top: "75%", left: "15%" },
  { emoji: "🎨", top: "85%", left: "90%" },
  { emoji: "📱", top: "30%", left: "5%" },
  { emoji: "💡", top: "40%", left: "95%" },
  { emoji: "🚀", top: "90%", left: "20%" },
  { emoji: "⚡", top: "35%", left: "8%" },
  { emoji: "🔥", top: "50%", left: "92%" },
  { emoji: "💎", top: "65%", left: "85%" },
];

export function SpinningWheel() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [selectedQuestion, setSelectedQuestion] = useState(
    "转动轮盘，喝杯奶茶!",
  );
  // 【新增】创建一个state来保存每次旋转的持续时间
  const [spinDuration, setSpinDuration] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);

  const spinWheel = () => {
    if (isSpinning) return;
    // 【修改】在这里计算持续时间，并存入state
    const durationInMs = Math.random() * 4000 + 4000 ; // 4到8秒
    setSpinDuration(durationInMs); // 保存到state
    setIsSpinning(true);

    const spins = Math.random() * 3 + 3;
    const finalRotation = currentRotation + spins * 360;

    setCurrentRotation(finalRotation);

    setTimeout(() => {
      const normalizedRotation = finalRotation % 360;
      const segmentAngle = 360 / wheelSegments.length;
      const winningAngle = (360 - normalizedRotation) % 360;
      // const segmentIndex = Math.floor(
      //   ((360 - normalizedRotation) % 360) / segmentAngle,
      // );
      // 用获胜角度除以每个扇形的角度，即可得到正确的索引
      const segmentIndex = Math.floor(winningAngle / segmentAngle);
      const selectedSegment = wheelSegments[segmentIndex];
      if (selectedSegment) {
        setSelectedQuestion(selectedSegment.question);
      }
      setIsSpinning(false);
      // setSelectedQuestion(selectedSegment.question);
      // setIsSpinning(false);
    }, durationInMs);
  } // 使用state中的持续时间

    // setIsSpinning(true);

    // Much slower spin duration between 5-8 seconds for very slow rotation
    // const duration = Math.random() * 4000 + 4000;

    // // Random final rotation (fewer rotations for slower effect)
    // const spins = Math.random() * 3 + 3; // 3-6 full rotations
    // const finalRotation = currentRotation + spins * 360;

    // setCurrentRotation(finalRotation);

    // Calculate which segment we land on - corrected calculation
  //   setTimeout(() => {
  //     const normalizedRotation = finalRotation % 360;
  //     const segmentAngle = 360 / wheelSegments.length;

  //     // The arrow points down (at 0 degrees from top), so we need to find which segment is at the top
  //     // We need to account for the rotation and find which segment is under the arrow
  //     const segmentIndex = Math.floor(
  //       ((360 - normalizedRotation) % 360) / segmentAngle,
  //     );
  //     const selectedSegment = wheelSegments[segmentIndex];

  //     setSelectedQuestion(selectedSegment.question);
  //     setIsSpinning(false);
  //   }, duration);
  // };

  const createWheelSegment = (
    segment: WheelSegment,
    index: number,
  ) => {
    const segmentAngle = 360 / wheelSegments.length;
    const startAngle = index * segmentAngle;

    // Create SVG path for segment - standard desktop size
    const centerX = 200;
    const centerY = 200;
    const radius = 180;

    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad =
      ((startAngle + segmentAngle) * Math.PI) / 180;

    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);

    const largeArcFlag = segmentAngle > 180 ? 1 : 0;

    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      "Z",
    ].join(" ");

    // Calculate text position
    const textAngle = startAngle + segmentAngle / 2;
    const textAngleRad = (textAngle * Math.PI) / 180;
    const textRadius = 130;
    const textX = centerX + textRadius * Math.cos(textAngleRad);
    const textY = centerY + textRadius * Math.sin(textAngleRad);

    // Split text into multiple lines to fit better
    const words = segment.question.split(" ");
    const lines = [];
    let currentLine = "";

    for (let i = 0; i < words.length; i++) {
      const testLine =
        currentLine + (currentLine ? " " : "") + words[i];
      if (testLine.length > 10 && currentLine) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    return (
      <g key={segment.id}>
        <path
          d={pathData}
          fill={segment.color}
          stroke="#ffffff"
          strokeWidth="2"
        />
        <text
          x={textX}
          y={textY}
          fill="#121212"
          fontSize="11"
          fontFamily="Manrope, sans-serif"
          fontWeight="bold"
          textAnchor="middle"
          dominantBaseline="middle"
          transform={`rotate(${textAngle}, ${textX}, ${textY})`}
        >
          {lines.map((line, lineIndex) => (
            <tspan
              key={lineIndex}
              x={textX}
              dy={lineIndex === 0 ? 0 : 13}
            >
              {line}
            </tspan>
          ))}
        </text>
      </g>
    );
  };

  return (
    <div
      className="h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gray-50"
      style={{ fontFamily: "Manrope, sans-serif" }}
    >
      {/* Minimalistic neutral background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50"></div>

      {/* Confetti emojis and icons scattered around */}
      {confettiElements.map((item, index) => (
        <div
          key={index}
          className="absolute text-2xl opacity-20 animate-pulse"
          style={{
            top: item.top,
            left: item.left,
            animationDelay: `${index * 0.5}s`,
            animationDuration: `${3 + index * 0.2}s`,
          }}
        >
          {item.emoji}
        </div>
      ))}

      {/* Icebreaker branding */}
      <div className="absolute top-6 left-6 z-20">
        <p
          className="text-xl font-semibold text-gray-600"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Icebreaker
        </p>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Wheel Container */}
        <div className="relative mb-8">
          {/* Black Arrow - pointing down into the wheel */}
          <div className="absolute -top-0 left-1/2 transform -translate-x-1/2 z-10">
            <div className="w-0 h-0 border-l-[18px] border-r-[18px] border-t-[30px] border-l-transparent border-r-transparent border-t-black"></div>
          </div>

          {/* Wheel */}
          <div
            ref={wheelRef}
            className="transition-transform ease-out"
            style={{
              transform: `rotate(${currentRotation}deg)`,
              transitionDuration: isSpinning ? "3s" : "0s",
            }}
          >
            <svg
              width="400"
              height="400"
              viewBox="0 0 400 400"
              className="rounded-full"
            >
              {wheelSegments.map((segment, index) =>
                createWheelSegment(segment, index),
              )}
              {/* Center circle */}
              <circle cx="200" cy="200" r="25" fill="#000000" />
              <circle cx="200" cy="200" r="12" fill="#ffffff" />
            </svg>
          </div>
        </div>

        {/* Spin Button */}
        <div className="mb-6">
          <Button
            onClick={spinWheel}
            disabled={isSpinning}
            className="bg-gray-800 text-white px-8 py-3 rounded-full hover:bg-gray-700 disabled:opacity-50 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            {isSpinning ? "转动ing" : "转起来"}
          </Button>
        </div>

        {/* Question Display - No background, just text*/
        <div className="text-center max-w-2xl">
          <p
            className="text-2xl font-semibold text-gray-800"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            转动轮盘，喝杯奶茶!
            {/* {selectedQuestion}
            {console.log("**", selectedQuestion)} */}
          </p>
        </div> }
      </div>
    </div>
  );
}