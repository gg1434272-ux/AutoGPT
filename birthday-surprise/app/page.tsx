"use client";

import { useState, useEffect } from "react";

export default function BirthdaySurprise() {
  const [stage, setStage] = useState(0);
  const [confetti, setConfetti] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);
  const [balloons, setBalloons] = useState([
    { id: 1, popped: false, color: "bg-pink-400", left: "10%", message: "You're amazing!" },
    { id: 2, popped: false, color: "bg-blue-400", left: "30%", message: "Best friend ever!" },
    { id: 3, popped: false, color: "bg-yellow-400", left: "50%", message: "Distance means nothing!" },
    { id: 4, popped: false, color: "bg-purple-400", left: "70%", message: "You light up my life!" },
    { id: 5, popped: false, color: "bg-green-400", left: "90%", message: "Forever grateful for you!" },
  ]);
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [showCake, setShowCake] = useState(false);

  useEffect(() => {
    const confettiArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
    }));
    setConfetti(confettiArray);
  }, []);

  const popBalloon = (id: number) => {
    setBalloons(balloons.map(b => b.id === id ? { ...b, popped: true } : b));
  };

  const blowCandle = (index: number) => {
    const newCandles = [...candles];
    newCandles[index] = false;
    setCandles(newCandles);
    
    if (newCandles.every(c => !c)) {
      setTimeout(() => setStage(4), 1000);
    }
  };

  const messages = [
    "Happy Birthday to my amazing BFF! 🎉",
    "Even though we're miles apart...",
    "You're always close to my heart ❤️",
    "Here's to another year of friendship!",
    "Can't wait to celebrate together soon! 🎂"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 overflow-hidden relative">
      {/* Confetti */}
      {confetti.map((conf) => (
        <div
          key={conf.id}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-fall"
          style={{
            left: `${conf.left}%`,
            animationDelay: `${conf.delay}s`,
            animationDuration: `${conf.duration}s`,
          }}
        />
      ))}

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Stage 0: Initial Entrance */}
        {stage === 0 && (
          <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 animate-bounce">
              🎉 SURPRISE! 🎉
            </h1>
            <p className="text-2xl md:text-4xl text-white mb-12 text-center">
              Someone special has a birthday today...
            </p>
            <button
              onClick={() => setStage(1)}
              className="px-8 py-4 bg-white text-purple-600 rounded-full text-xl font-bold hover:scale-110 transform transition-all duration-300 shadow-2xl"
            >
              Click to Continue 🎁
            </button>
          </div>
        )}

        {/* Stage 1: Birthday Messages */}
        {stage === 1 && (
          <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-8 text-center">
                Happy Birthday! 🎂
              </h2>
              <div className="space-y-4 mb-8">
                {messages.map((msg, idx) => (
                  <p
                    key={idx}
                    className="text-xl md:text-2xl text-gray-700 text-center animate-slideIn"
                    style={{ animationDelay: `${idx * 0.5}s` }}
                  >
                    {msg}
                  </p>
                ))}
              </div>
              <button
                onClick={() => setStage(2)}
                className="w-full px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-xl font-bold hover:scale-105 transform transition-all duration-300 shadow-lg"
              >
                Pop Some Balloons! 🎈
              </button>
            </div>
          </div>
        )}

        {/* Stage 2: Balloon Popping Game */}
        {stage === 2 && (
          <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
              Pop the balloons for special messages! 🎈
            </h2>
            <div className="relative w-full h-96 mb-8">
              {balloons.map((balloon) => (
                <div
                  key={balloon.id}
                  className="absolute bottom-0 cursor-pointer transform transition-all duration-300 hover:scale-110"
                  style={{ left: balloon.left }}
                  onClick={() => !balloon.popped && popBalloon(balloon.id)}
                >
                  {!balloon.popped ? (
                    <div className="relative animate-float">
                      <div className={`w-20 h-24 ${balloon.color} rounded-full shadow-lg`} />
                      <div className="w-1 h-16 bg-gray-400 mx-auto" />
                    </div>
                  ) : (
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl animate-popIn w-48">
                      <p className="text-lg font-bold text-purple-600 text-center">
                        {balloon.message}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {balloons.every(b => b.popped) && (
              <button
                onClick={() => {
                  setShowCake(true);
                  setStage(3);
                }}
                className="px-8 py-4 bg-white text-purple-600 rounded-full text-xl font-bold hover:scale-110 transform transition-all duration-300 shadow-2xl animate-bounce"
              >
                Time for Cake! 🎂
              </button>
            )}
          </div>
        )}

        {/* Stage 3: Birthday Cake */}
        {stage === 3 && showCake && (
          <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
              Make a wish and blow out the candles! 🕯️
            </h2>
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
              {/* Candles */}
              <div className="flex justify-center gap-8 mb-8">
                {candles.map((lit, idx) => (
                  <div
                    key={idx}
                    className="cursor-pointer transform transition-all duration-300 hover:scale-110"
                    onClick={() => lit && blowCandle(idx)}
                  >
                    {lit ? (
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-8 bg-yellow-400 rounded-full animate-flicker" />
                        <div className="w-3 h-16 bg-gradient-to-b from-pink-300 to-pink-500 rounded-sm" />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center opacity-50">
                        <div className="w-2 h-8" />
                        <div className="w-3 h-16 bg-gradient-to-b from-gray-300 to-gray-500 rounded-sm" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {/* Cake */}
              <div className="relative">
                <div className="w-64 h-48 bg-gradient-to-b from-pink-400 to-pink-600 rounded-t-3xl shadow-xl" />
                <div className="w-72 h-12 bg-gradient-to-b from-pink-600 to-pink-800 -mt-2 mx-auto rounded-lg shadow-xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-4xl font-bold text-white">🎂</p>
                </div>
              </div>
            </div>
            <p className="text-xl text-white mt-8 animate-pulse">
              Click on each candle to blow it out!
            </p>
          </div>
        )}

        {/* Stage 4: Final Message */}
        {stage === 4 && (
          <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl">
              <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mb-8 text-center animate-pulse">
                🎉 Happy Birthday! 🎉
              </h2>
              <div className="space-y-6 text-center">
                <p className="text-2xl md:text-3xl text-gray-700 font-semibold">
                  To my incredible best friend,
                </p>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                  Distance may separate us physically, but our friendship knows no bounds. 
                  You mean the world to me, and I'm so grateful for every moment we've shared.
                </p>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                  Here's to another amazing year filled with joy, laughter, and all your dreams coming true!
                </p>
                <p className="text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 font-bold mt-8">
                  Love you always! ❤️
                </p>
                <div className="text-6xl mt-8 animate-bounce">
                  🎂 🎈 🎁 🎉 ✨
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
