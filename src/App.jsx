
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bell, DollarSign, MousePointerClick, Percent, RotateCw,
  Flame, EllipsisVertical, Home, Gift, Users, Trophy,
  Star, ChevronRight, Lock, Copy, Shirt, CheckCircle2, Clock
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

const neon = { base: "#F7F200", glow: "0 0 8px rgba(247,242,0,.45), 0 0 16px rgba(247,242,0,.25)" };
const cardClass = "rounded-2xl bg-[#121212] border border-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] p-3 sm:p-5 flex items-center justify-between font-benzin-bold";

const Stat = ({ icon: Icon, label, value }) => (
  <motion.div layout initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:.25}} className={cardClass}>
    <div className='flex items-center gap-3'>
      <div className='h-10 w-10 grid place-items-center rounded-xl' style={{background:"linear-gradient(135deg,#1a1a1a,#0e0e0e)",boxShadow:neon.glow,border:"1px solid rgba(255,255,255,.06)"}}>
        <Icon style={{color: neon.base}} size={20} />
      </div>
      <div>
        <div className='text-sm text-white/70'>{label}</div>
        <div className='text-xl font-semibold' style={{color: neon.base}}>{value}</div>
      </div>
    </div>
  </motion.div>
);

const genData = () => ({
  today: [
    { time: "12am", earnings: 0 },{ time: "1am", earnings: 0 },{ time: "2am", earnings: 0 },
    { time: "3am", earnings: 0 },{ time: "4am", earnings: 5 },{ time: "5am", earnings: 0 },{ time: "6am", earnings: 0 },
  ],
  yesterday: [{ time:"12am",earnings:2 },{ time:"3am",earnings:3 },{ time:"6am",earnings:1 },{ time:"9am",earnings:0 },{ time:"12pm",earnings:4 }],
  week: [{ time:"Mon",earnings:5 },{ time:"Tue",earnings:3 },{ time:"Wed",earnings:8 },{ time:"Thu",earnings:4 },{ time:"Fri",earnings:6 },{ time:"Sat",earnings:2 },{ time:"Sun",earnings:7 }],
  month: Array.from({length:30},(_,i)=>({ time: `${i+1}`.padStart(2,"0"), earnings: Math.floor(Math.random()*10) }))
});

const mockNotifications = [
  { id: 1, title: "Новый оффер", text: "Stimulus AI Income Relief стал доступен", time: "2 ч назад", read: false },
  { id: 2, title: "Выплата", text: "$38.00 отправлено на USDT", time: "вчера", read: true },
];

const offers = [
  { id: 1, title: "MyJobsCorner – Disney", payout: 7, logo: "D" },
  { id: 2, title: "Stimulus Assistance", payout: 9, logo: "S" },
  { id: 3, title: "Stimulus Assistance (Interest Rate Relief)", payout: 4, logo: "%" },
  { id: 4, title: "Stimulus Assistance (AI Income Relief)", payout: 8, logo: "AI" },
  { id: 5, title: "Labubu $250", payout: 8, logo: "$" },
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [period, setPeriod] = useState("today");
  const [allData, setAllData] = useState(genData());
  const [tick, setTick] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [method, setMethod] = useState("USDT (TRC20)");
  const methods = ["USDT (TRC20)", "PayPal", "Bank card (Visa/Mastercard)"];
  const payoutHistory = [
    { id: 101, date: "2025-08-07", amount: 38, status: "Выплачено" },
    { id: 102, date: "2025-07-29", amount: 24, status: "В обработке" },
  ];

  const data = useMemo(() => allData[period] || [], [allData, period]);
  const yMax = useMemo(() => Math.max(1, ...data.map(d => d.earnings || 0)) + 1, [data]);

  // Mobile breakpoint + axis density
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 480px)");
    const handler = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener ? mq.addEventListener("change", handler) : mq.addListener(handler);
    return () => { mq.removeEventListener ? mq.removeEventListener("change", handler) : mq.removeListener(handler); };
  }, []);
  const xInterval = isMobile ? (period === "month" ? 6 : 1) : (period === "month" ? 4 : 0);

  // Auto refresh (10 min)
  useEffect(() => {
    const id = setInterval(() => { setAllData(genData()); setTick(t => t + 1); }, 600000);
    return () => clearInterval(id);
  }, []);

  function BalanceBadge({ onBellClick, onAvatarClick }) {
    return (
      <div className="flex items-center gap-3 rounded-2xl px-4 py-3 font-benzin-bold"
           style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03)" }}>
        <div className="text-sm">
          <div className="text-white/60">Balance:</div>
          <div className="text-lg font-semibold tracking-wide" style={{ color: neon.base, textShadow: neon.glow }}>$5.00</div>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <button onClick={onBellClick} className="h-9 w-9 rounded-xl grid place-items-center hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <Bell size={18} className="text-white/80" />
          </button>
          <button onClick={onAvatarClick} className="h-9 w-9 rounded-xl overflow-hidden" style={{ background: "#222", border: "1px solid #333" }}>
            <div className="w-full h-full grid place-items-center text-white/70">U</div>
          </button>
        </div>
      </div>
    );
  }

  const NavButton = ({ label, Icon }) => (
    <button onClick={() => setTab(label)} className="flex flex-col items-center gap-1 py-2 rounded-2xl hover:bg-white/5 font-benzin-bold">
      <div className="h-10 w-10 grid place-items-center rounded-2xl" style={{ border: "1px solid rgba(255,255,255,0.08)", boxShadow: tab === label ? neon.glow : undefined }}>
        <Icon size={18} style={{ color: tab === label ? neon.base : "#B0B0B0" }} />
      </div>
      <span className="text-xs" style={{ color: tab === label ? neon.base : "#B0B0B0" }}>{label}</span>
    </button>
  );

  // ---------- HOME ----------
  const HomeTab = () => (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-5xl px-3 sm:px-4 pb-32">
      <div className="bg-black/50 rounded-3xl p-3 sm:p-6 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="text-3xl font-extrabold tracking-tight">Live Аналитика</div>
          <div className="flex items-center gap-2 text-white/70">
            <Flame size={18} style={{ color: neon.base }} />
            <EllipsisVertical className="opacity-60" />
          </div>
        </div>

        <div className="mb-5 relative inline-block">
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="appearance-none bg-[#121212] border border-white/10 rounded-2xl px-4 py-3 pr-8 text-sm focus:outline-none" style={{ color: neon.base }}>
            <option value="today">Сегодня</option>
            <option value="yesterday">Вчера</option>
            <option value="week">Неделя</option>
            <option value="month">Месяц</option>
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/60">▼</div>
        </div>

        {/* 2x2 on phones */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-4">
          <Stat icon={MousePointerClick} label="Clicks" value="0" />
          <Stat icon={RotateCw} label="Conversions" value="1" />
          <Stat icon={Percent} label="Conv. Rate" value="Infinity%" />
          <div className={cardClass} style={{ boxShadow: neon.glow }}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 grid place-items-center rounded-xl" style={{ background: "linear-gradient(135deg, #1a1a1a, #0e0e0e)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <DollarSign style={{ color: neon.base }} size={20} />
              </div>
              <div>
                <div className="text-sm text-white/70">Earnings</div>
                <div className="text-xl font-semibold" style={{ color: neon.base }}>$5.00</div>
              </div>
            </div>
          </div>
        </div>

        {/* chart: no side margins, compact axes */}
        <motion.div key={`${period}-${tick}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-4 rounded-2xl border border-white/10 bg-[#0D0D0D] p-3 sm:p-4">
          <div className="text-sm mb-2" style={{ color: neon.base }}>● APE TRAFF</div>
          <div className={isMobile ? "h-48 w-full" : "h-56 w-full"}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="time" stroke="#999" tick={{ fill: "#999", fontSize: isMobile ? 10 : 12 }} axisLine={{ stroke: "#333" }} interval={xInterval} tickLine={false} padding={{ left: 0, right: 0 }} tickMargin={isMobile ? 2 : 6} />
                <YAxis stroke="#999" tick={{ fill: "#999", fontSize: isMobile ? 10 : 12 }} axisLine={{ stroke: "#333" }} width={isMobile ? 28 : 40} tickMargin={4} domain={[0, Math.max(2, yMax)]} />
                <Tooltip contentStyle={{ background: "#111", border: "1px solid #333", borderRadius: 12 }} labelStyle={{ color: "#aaa" }} itemStyle={{ color: neon.base }} />
                <Line type="monotone" dataKey="earnings" stroke={neon.base} strokeWidth={3} dot={false} isAnimationActive />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  // ---------- OFFERS ----------
  const OffersTab = () => (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-5xl px-3 sm:px-4 pb-32">
      <div className="bg-black/50 rounded-3xl p-3 sm:p-6 border border-white/10">
        <div className="text-3xl font-extrabold tracking-tight mb-4">Offers</div>
        <div className="space-y-3">
          {offers.map((o) => (
            <button key={o.id} onClick={() => setSelected(o)} className="w-full text-left rounded-2xl border border-white/10 bg-[#121212] p-4 hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#0E0E0E] grid place-items-center border border-white/10 text-white/70">{o.logo}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-white/90 truncate">{o.title}</div>
                  <div className="mt-1" style={{ color: neon.base }}>${o.payout} Payout</div>
                </div>
                <Star size={18} className="text-white/40" />
                <ChevronRight size={18} className="text-white/40" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );

  // ---------- REFERRALS ----------
  const myRefCode = "APE-XYZ123";
  const [refInput, setRefInput] = useState("");
  const ReferralsTab = () => (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-5xl px-3 sm:px-4 pb-32">
      <div className="bg-black/50 rounded-3xl p-3 sm:p-6 border border-white/10">
        <div className="text-3xl font-extrabold tracking-tight mb-2">Referrals</div>
        <div className="text-white/70 mb-6">Получай до <span style={{ color: neon.base }}>10%</span> дохода со своих реффералов.</div>
        <div className="mb-6">
          <div className="text-sm text-white/60 mb-2">Твой реферальный код</div>
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-2xl border border-white/10 bg-[#121212] px-4 py-3 text-lg" style={{ color: neon.base }}>{myRefCode}</div>
            <button onClick={() => { navigator.clipboard?.writeText?.(myRefCode); }} className="h-12 px-4 rounded-2xl border border-white/10 hover:bg-white/5">
              <Copy size={18} className="text-white/80" />
            </button>
          </div>
        </div>
        <div className="mb-3 text-sm text-white/60">Введи код пригласившего</div>
        <div className="flex gap-2">
          <input value={refInput} onChange={(e) => setRefInput(e.target.value)} placeholder="Например: APE-ABCD12" className="flex-1 rounded-2xl bg-[#121212] border border-white/10 px-4 py-3 outline-none" />
          <button onClick={() => alert(`Код ${refInput || ""} отправлен на подтверждение`)} className="rounded-2xl px-5" style={{ background: neon.base, color: "#111", boxShadow: neon.glow }}>Подтвердить</button>
        </div>
      </div>
    </motion.div>
  );

  // ---------- LEVELS ----------
  const levelProgress = 420, levelGoal = 1500;
  const levels = [
    { id: 1, title: "Level 1", open: true, goal: levelGoal, reward: "Мерч — футболка" },
    { id: 2, title: "Level 2", open: false, goal: 5000, reward: "Soon" },
    { id: 3, title: "Level 3", open: false, goal: 10000, reward: "Soon" },
    { id: 4, title: "Level 4", open: false, goal: 20000, reward: "Soon" },
    { id: 5, title: "Level 5", open: false, goal: 50000, reward: "Soon" },
  ];
  const LevelsTab = () => (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-5xl px-3 sm:px-4 pb-32">
      <div className="bg-black/50 rounded-3xl p-3 sm:p-6 border border-white/10">
        <div className="text-3xl font-extrabold tracking-tight mb-4">Levels</div>
        <div className="space-y-3">
          {levels.map((lv) => (
            <div key={lv.id} className="rounded-2xl border border-white/10 bg-[#121212] p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-xl bg-[#0E0E0E] grid place-items-center border border-white/10">
                  {lv.open ? <Shirt size={18} style={{ color: neon.base }} /> : <Lock size={18} className="text-white/50" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white/90">{lv.title}</div>
                  <div className="text-white/60 text-sm">Цель: ${lv.goal}</div>
                </div>
                <div className="text-sm text-white/70">{lv.open ? lv.reward : "Заблокировано"}</div>
              </div>
              {lv.id === 1 && (
                <div>
                  <div className="h-3 w-full rounded-xl bg-black/40 border border-white/10 overflow-hidden">
                    <div className="h-full" style={{ width: `${Math.min(100, (levelProgress / levelGoal) * 100)}%`, background: neon.base, boxShadow: neon.glow }} />
                  </div>
                  <div className="mt-2 text-sm text-white/70">${levelProgress} / ${levelGoal}</div>
                </div>
              )}
              {!lv.open && (<div className="mt-2 text-xs text-white/50">Откроется после достижения предыдущего уровня</div>)}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const Notifications = () => (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111] p-5">
        <div className="text-lg font-semibold mb-3">Уведомления</div>
        <div className="space-y-2">
          {mockNotifications.map((n) => (
            <div key={n.id} className="rounded-2xl border border-white/10 bg-[#161616] p-3">
              <div className="flex items-center justify-between">
                <div className="text-white/90">{n.title}</div>
                {n.read ? <CheckCircle2 size={16} className="text-white/40" /> : <Clock size={16} style={{ color: neon.base }} />}
              </div>
              <div className="text-white/70 text-sm mt-1">{n.text}</div>
              <div className="text-white/40 text-xs mt-1">{n.time}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <button onClick={() => setShowNotifications(false)} className="rounded-2xl border border-white/10 px-4 py-2 hover:bg-white/5">Закрыть</button>
        </div>
      </div>
    </div>
  );

  const Profile = () => (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center px-4">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#111] p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-12 w-12 rounded-2xl bg-[#1b1b1b] grid place-items-center border border-white/10">U</div>
          <div>
            <div className="text-lg">Профиль</div>
            <div className="text-white/60 text-sm">Выплаты и методы</div>
          </div>
        </div>
        <div className="mb-5">
          <div className="text-sm text-white/60 mb-2">Метод выплаты</div>
          <div className="grid sm:grid-cols-3 gap-2">
            {methods.map((m) => (
              <button key={m} onClick={() => setMethod(m)} className="rounded-2xl border border-white/10 px-3 py-3 text-sm hover:bg-white/5"
                style={{ boxShadow: method === m ? neon.glow : undefined, color: method === m ? "#111" : "#EAEAEA", background: method === m ? neon.base : "#161616" }}>{m}</button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-sm text-white/60 mb-2">История выплат</div>
          <div className="space-y-2">
            {payoutHistory.map((p) => (
              <div key={p.id} className="rounded-2xl border border-white/10 bg-[#161616] p-3 flex items-center justify-between">
                <div><div className="text-white/90">${p.amount.toFixed(2)}</div><div className="text-white/40 text-xs">{p.date}</div></div>
                <div className="text-sm" style={{ color: p.status === "Выплачено" ? neon.base : "#B0B0B0" }}>{p.status}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 flex gap-3 justify-end">
          <button onClick={() => setShowProfile(false)} className="rounded-2xl border border-white/10 px-4 py-2 hover:bg-white/5">Закрыть</button>
          <button className="rounded-2xl px-4 py-2" style={{ background: neon.base, color: "#111", boxShadow: neon.glow }}>Запросить выплату</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white font-benzin-bold">
      <div className="mx-auto max-w-5xl px-4 pt-5 pb-2">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-black tracking-wide">
            <span className="opacity-90">APE</span>{" "}
            <span style={{color:neon.base,textShadow:neon.glow}}>TRAFF</span>
          </div>
          <BalanceBadge onBellClick={()=>setShowNotifications(true)} onAvatarClick={()=>setShowProfile(true)}/>
        </div>
      </div>

      {tab==="Home" && <HomeTab/>}
      {tab==="Offers" && <OffersTab/>}
      {tab==="Referrals" && <ReferralsTab/>}
      {tab==="Levels" && <LevelsTab/>}

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center px-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111] p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-xl bg-[#0E0E0E] grid place-items-center border border-white/10 text-white/70">{selected.logo}</div>
              <div className="text-lg leading-tight">{selected.title}</div>
            </div>
            <div className="text-white/70 mb-5">Выплата: <span style={{color:neon.base}}>${selected.payout}</span></div>
            <div className="flex gap-3">
              <button onClick={()=>setSelected(null)} className="flex-1 rounded-2xl border border-white/10 px-4 py-3 hover:bg-white/5">Закрыть</button>
              <button onClick={()=>alert("Запрос отправлен")} className="flex-1 rounded-2xl px-4 py-3" style={{background:neon.base,color:"#111",boxShadow:neon.glow}}>Запросить доступ</button>
            </div>
          </div>
        </div>
      )}

      {showNotifications && <Notifications/>}
      {showProfile && <Profile/>}

      <nav className="fixed bottom-0 inset-x-0 mx-auto max-w-5xl px-4 pb-4">
        <div className="grid grid-cols-4 bg-[#0E0E0E]/90 backdrop-blur rounded-3xl border border-white/10 p-2">
          <NavButton label="Home" Icon={Home}/>
          <NavButton label="Offers" Icon={Gift}/>
          <NavButton label="Referrals" Icon={Users}/>
          <NavButton label="Levels" Icon={Trophy}/>
        </div>
      </nav>
    </div>
  );
}
