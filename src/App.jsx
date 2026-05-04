import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function App() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const params = new URLSearchParams(window.location.search);
  const to = params.get("to") || "Crush";
  const from = params.get("from") || "Someone";

  const [accepted, setAccepted] = useState(false);
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState(`Do you love me, ${to}? 🥺`);
  const [sticker, setSticker] = useState("/stickers/shy.webp");
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const moveNo = () => {
    // Card ရဲ့ အပြင်ဘက်ကို လုံးဝ ထွက်မသွားအောင် Range ကို အကန့်အသတ်နဲ့ ထားခြင်း
    const rangeX = window.innerWidth < 500 ? 100 : 200;
    const rangeY = window.innerHeight < 500 ? 150 : 250;

    const x = (Math.random() - 0.5) * rangeX;
    const y = (Math.random() - 0.5) * rangeY;
    setPos({ x, y });
  };

  const noClick = () => {
    if (count === 0) {
      setMsg("သေချာလား? 😢");
      setSticker("/stickers/sad1.webp");
    } else if (count === 1) {
      setMsg("တကယ်ကြီးလား? 🥹");
      setSticker("/stickers/sad2.webp");
    } else {
      setMsg("မရဘူးလေ 😝");
      setSticker("/stickers/cry.webp");
      moveNo();
    }
    setCount(count + 1);
  };

  if (accepted) {
    return (
      <div className="fixed inset-0 bg-pink-100 flex items-center justify-center p-4 overflow-hidden">
        <Confetti width={windowSize.width} height={windowSize.height} />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 rounded-[2rem] shadow-2xl text-center w-full max-w-[350px] border-4 border-white"
        >
          <h1 className="text-4xl font-black text-pink-600 mb-4">
            Yayyy!💖 <br /> I know it love you too{" "}
          </h1>
          <img
            src="/stickers/happy.webp"
            className="w-40 h-40 object-cover mx-auto rounded-2xl shadow-md mb-4"
            alt="Happy"
          />
          <p className="text-xl font-bold text-gray-800">
            ပိုပိုပြီး ချစ်ကြမယ်နော်
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    // fixed inset-0 က screen အပြည့်ယူထားပြီး overflow-hidden က screen မရွေ့အောင် တားပေးပါတယ်
    <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-pink-200 to-rose-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-[2.5rem] shadow-2xl text-center w-full max-w-[90vw] sm:max-w-[400px] border border-white/50 relative"
      >
        <div className="flex justify-center mb-4">
          <img
            src={sticker}
            className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-3xl shadow-sm"
            alt="Sticker"
          />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight mb-2 px-2">
          {msg}
        </h1>

        <div className="inline-block px-4 py-1 bg-pink-50 text-pink-500 rounded-full text-xs font-bold mb-8 uppercase tracking-wider">
          ချစ်တယ် ပြန်ချစ်မှာလား?
        </div>

        {/* Buttons - Mobile မှာ နေရာမရွေ့အောင် ညှိထားပါတယ် */}
        <div className="flex items-center justify-center gap-4 relative min-h-[60px]">
          <button
            onClick={() => setAccepted(true)}
            className="px-8 py-3 bg-pink-400 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-transform z-20"
          >
            Yes 💘
          </button>

          <motion.button
            animate={{ x: pos.x, y: pos.y }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            onClick={noClick}
            // Mobile မှာ Mouse မရှိလို့ touch လုပ်ရင် ပြေးအောင် onClick မှာ moveNo ပါပြီးသားပါ
            onMouseEnter={count >= 2 ? moveNo : undefined}
            className="px-8 py-3 bg-white text-gray-500 font-bold rounded-2xl shadow-md border border-gray-100 z-20 whitespace-nowrap"
          >
            No 😝
          </motion.button>
        </div>
      </motion.div>

      {/* Background Decor */}
      <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-pink-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-[-50px] left-[-50px] w-40 h-40 bg-rose-300/20 rounded-full blur-3xl" />
    </div>
  );
}
