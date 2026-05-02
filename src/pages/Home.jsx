import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const slideData = [
  {
    tag: "Your College Study Hub",
    title1: "Padhai ka",
    title2: "full arsenal",
    sub: "ek hi jagah milega sab kuch",
    desc: "Notes, Previous Year Papers, Important Links — apne branch aur semester ke hisaab se filter karo aur download karo.",
  },
  {
    tag: "Previous Year Papers",
    title1: "Exam ki",
    title2: "taiyari karo",
    sub: "mid sem se final tak sab covered",
    desc: "Saare purane papers year-wise organized hain — mid semester aur final exams dono ke liye practice karo.",
  },
  {
    tag: "Important Resources",
    title1: "Smart links",
    title2: "curated for you",
    sub: "YouTube, docs, websites sab yahan",
    desc: "Admins ne carefully select kiye hain best online resources.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slideData.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const slideBgs = [
    "bg-gradient-to-br from-[#1a1208] via-[#2d1f00] to-[#0d0d0d]",
    "bg-gradient-to-br from-[#0a1628] via-[#0f2545] to-[#0d0d0d]",
    "bg-gradient-to-br from-[#0f1a10] via-[#1a2e1b] to-[#0d0d0d]",
  ];

  const data = slideData[current];

  return (
    <div className="bg-[#0d0d0d] text-white overflow-x-hidden">
       
      <div className="relative h-155 flex items-center overflow-hidden">
        
        {/* Background */}
        {slideBgs.map((bg, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${bg} ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Content */}
        <div className="relative z-10 px-6 md:px-12 lg:px-20 xl:px-32 max-w-3xl transition-all duration-500">
          
          <span className="text-[#c9a84c] text-xs uppercase tracking-widest">
            {data.tag}
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-4">
            {data.title1}
            <br />
            <span className="text-[#c9a84c]">{data.title2}</span>
          </h1>

          <p className="italic text-white/80 mt-3">{data.sub}</p>

          <p className="text-white/90 mt-4 max-w-lg">{data.desc}</p>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => navigate("/explore")}
              className="bg-[#c9a84c] text-black px-6 py-3 rounded font-semibold hover:bg-[#e6c46a]"
            >
              Explore
            </button>
          </div>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-6 left-6 md:left-12 lg:left-20 xl:left-32 flex gap-2">
          {slideData.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 cursor-pointer transition-all ${
                i === current
                  ? "w-10 bg-[#c9a84c]"
                  : "w-5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* About */}
      <div className="bg-[#faf8f3] text-black px-6 md:px-12 lg:px-20 xl:px-32 py-20 grid md:grid-cols-2 gap-12">
        
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Designed for students
          </h2>

          <p className="text-gray-600 leading-relaxed">
            matProv ek centralized platform hai jahan tumhare college ke
            saare study resources milte hain — notes, PYQs, links sab ek jagah.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="p-5 bg-white border rounded">
            <h3 className="text-2xl font-bold">500+</h3>
            <p className="text-sm text-gray-500">Study materials</p>
          </div>
          <div className="p-5 bg-white border rounded">
            <h3 className="text-2xl font-bold">8+</h3>
            <p className="text-sm text-gray-500">Branches</p>
          </div>
          <div className="p-5 bg-white border rounded">
            <h3 className="text-2xl font-bold">100%</h3>
            <p className="text-sm text-gray-500">Free</p>
          </div>
          <div className="p-5 bg-white border rounded">
            <h3 className="text-2xl font-bold">24/7</h3>
            <p className="text-sm text-gray-500">Available</p>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="px-6 md:px-12 lg:px-20 xl:px-32 py-20">
        
        <h2 className="text-3xl font-bold text-center mb-12">
          3 steps mein sab mil jaata hai
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div>
            <h3 className="text-xl font-semibold mb-2">01 Select Branch</h3>
            <p className="text-white/70">Apna branch aur semester choose karo</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">02 Browse</h3>
            <p className="text-white/70">Notes, PYQs ya links explore karo</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">03 Download</h3>
            <p className="text-white/70">Direct PDF download karo</p>
          </div>

        </div>
      </div>

    </div>
  );
}