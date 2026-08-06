import { useState, useEffect, createContext, useContext } from "react";
export const DataCtx = createContext(null);
const useData = () => useContext(DataCtx) || DEMO_DATA;
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

/* ─── Tabler icons ──────────────────────────────────────────────────────── */
function useTabler() {
  useEffect(() => {
    if (document.querySelector("[data-tabler]")) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css";
    l.setAttribute("data-tabler", "1");
    document.head.appendChild(l);
  }, []);
}

/* ─── Responsive ─────────────────────────────────────────────────────────── */
function useW() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1100);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

/* ─── Theme ──────────────────────────────────────────────────────────────── */
const C = {
  bg: "#f5f5f5", s1: "#ffffff", s2: "#fafafa", s3: "#f0f0f0",
  border: "#e0e0e0", borderH: "#9e9e9e",
  nav: "#2d2d2d", navB: "#3d3d3d", navT: "#a0a0a0", navA: "#ec4899",
  p: "#ec4899", pBg: "#fce7f3", pDim: "#fbcfe8", pL: "#f9a8d4",
  v: "#6b7280", vBg: "#f3f4f6",
  g: "#10b981", gBg: "#d1fae5",
  r: "#ef4444", rBg: "#fee2e2",
  a: "#f59e0b", aBg: "#fef3c7",
  o: "#f97316", oBg: "#ffedd5",
  text: "#1f2937", sec: "#6b7280", mut: "#9ca3af",
  sh: "0 1px 3px rgba(0,0,0,0.07),0 1px 2px rgba(0,0,0,0.04)",
  shM: "0 4px 12px rgba(0,0,0,0.08)",
};
const AVC = { TN:"#ec4899",SM:"#6b7280",PP:"#f59e0b",ND:"#10b981",JV:"#ef4444",KM:"#f97316",AH:"#ec4899",CF:"#9ca3af",ZM:"#a855f7",NL:"#9ca3af",AO:"#ec4899",AK:"#ec4899",PM:"#6b7280",LZ:"#10b981",TS:"#f59e0b","?":"#9ca3af" };

/* ─── All data ───────────────────────────────────────────────────────────── */
const revData = [{d:"1 Apr",r:18400},{d:"8 Apr",r:22100},{d:"15 Apr",r:19800},{d:"22 Apr",r:25300},{d:"29 Apr",r:23100},{d:"6 May",r:28700},{d:"9 May",r:31200}];
const platData = [{m:"Nov",sub:28,com:7},{m:"Dec",sub:35,com:9},{m:"Jan",sub:44,com:11},{m:"Feb",sub:56,com:14},{m:"Mar",sub:68,com:17},{m:"Apr",sub:84,com:20},{m:"May",sub:98,com:24}];
const plData = [{m:"Jan",rev:62400,exp:58200,profit:4200},{m:"Feb",rev:68100,exp:60400,profit:7700},{m:"Mar",rev:74300,exp:63100,profit:11200},{m:"Apr",rev:79800,exp:66500,profit:13300},{m:"May",rev:96720,exp:81600,profit:15120}];
const payMethods = [{name:"Card",value:58,color:"#0694a2"},{name:"EFT",value:22,color:"#5a67d8"},{name:"PayLink",value:14,color:"#2f855a"},{name:"Cash",value:6,color:"#b7791f"}];

const DEMO_BOOKINGS = [
  {id:1,time:"09:00",client:"Thandi Nkosi",service:"Full Highlights + Blowdry",staff:"Ayesha K.",dur:120,amount:950,status:"completed",av:"TN",paid:true},
  {id:2,time:"09:30",client:"Sarah Mitchell",service:"Classic Manicure",staff:"Precious M.",dur:45,amount:280,status:"completed",av:"SM",paid:true},
  {id:3,time:"10:00",client:"Priya Pillay",service:"Luxury Facial + Massage",staff:"Lindiwe Z.",dur:90,amount:750,status:"in-progress",av:"PP",paid:false},
  {id:4,time:"11:30",client:"Nomsa Dlamini",service:"Balayage Full",staff:"Ayesha K.",dur:180,amount:1400,status:"confirmed",av:"ND",paid:false},
  {id:5,time:"12:00",client:"Jessica van der Berg",service:"Gel Nails + Art",staff:"Precious M.",dur:60,amount:420,status:"confirmed",av:"JV",paid:false},
  {id:6,time:"13:00",client:"Keitumetse Mokoena",service:"Hair Treatment",staff:"Thabo S.",dur:60,amount:380,status:"confirmed",av:"KM",paid:false},
  {id:7,time:"14:30",client:"Amira Hassan",service:"Lash Extensions",staff:"Lindiwe Z.",dur:90,amount:680,status:"confirmed",av:"AH",paid:false},
  {id:8,time:"16:00",client:"Cara Fourie",service:"Colour + Cut",staff:"Ayesha K.",dur:120,amount:820,status:"cancelled",av:"CF",paid:false},
];
const DEMO_CLIENTS = [
  {id:1,name:"Thandi Nkosi",email:"thandi.n@gmail.com",phone:"+27 82 456 7890",visits:28,ltv:14200,last:"Today",tags:["VIP","Regular"],status:"active",av:"TN",notes:"Prefers Ayesha. Allergic to PPD dye. Birthday: 14 Jun.",next:"Today 09:00",joined:"Jan 2024",avg:507},
  {id:2,name:"Sarah Mitchell",email:"sarah.m@icloud.com",phone:"+27 71 234 5678",visits:4,ltv:2100,last:"Today",tags:["New","Nails"],status:"active",av:"SM",notes:"Referred by Thandi. Monthly nail package interest.",next:"Today 09:30",joined:"Apr 2025",avg:525},
  {id:3,name:"Priya Pillay",email:"priya.pillay@workcorp.co.za",phone:"+27 83 987 6543",visits:15,ltv:8900,last:"Today",tags:["Regular","Facial"],status:"active",av:"PP",notes:"Books facials every 3 weeks. Corporate invoice required.",next:"Today 10:00",joined:"Aug 2024",avg:593},
  {id:4,name:"Nomsa Dlamini",email:"nomsa.d@gmail.com",phone:"+27 79 111 2233",visits:9,ltv:5600,last:"1 week ago",tags:["Regular","Hair"],status:"active",av:"ND",notes:"Loves balayage. Send WA reminder 48h before.",next:"Today 11:30",joined:"Nov 2024",avg:622},
  {id:5,name:"Jessica van der Berg",email:"jess.vdb@gmail.com",phone:"+27 82 555 9988",visits:22,ltv:11400,last:"Today",tags:["VIP","Nails"],status:"active",av:"JV",notes:"Gel nails every 3 weeks. Pays upfront.",next:"Today 12:00",joined:"Mar 2024",avg:518},
  {id:6,name:"Keitumetse Mokoena",email:"keitu.m@outlook.com",phone:"+27 76 333 4455",visits:6,ltv:3100,last:"3 weeks ago",tags:["At-Risk"],status:"at-risk",av:"KM",notes:"Missed last 2 appointments. Send re-engagement offer.",next:"Today 13:00",joined:"Dec 2024",avg:517},
  {id:7,name:"Amira Hassan",email:"amira.hassan@gmail.com",phone:"+27 84 666 7788",visits:12,ltv:7200,last:"1 week ago",tags:["Regular","Lashes"],status:"active",av:"AH",notes:"Lash fills every 3 weeks. Prepays.",next:"Today 14:30",joined:"Sep 2024",avg:600},
  {id:8,name:"Cara Fourie",email:"cara.f@gmail.com",phone:"+27 73 222 3344",visits:2,ltv:980,last:"2 months ago",tags:["Inactive"],status:"inactive",av:"CF",notes:"Cancelled today. Send win-back campaign.",next:null,joined:"Feb 2025",avg:490},
];
const DEMO_TXNS = [
  {id:"TXN-2841",date:"Today 09:02",client:"Thandi Nkosi",amount:950,fee:23.75,net:926.25,method:"Card",status:"settled"},
  {id:"TXN-2840",date:"Today 09:31",client:"Sarah Mitchell",amount:280,fee:7.00,net:273.00,method:"Card",status:"settled"},
  {id:"TXN-2839",date:"Today 09:55",client:"Priya Pillay",amount:750,fee:18.75,net:731.25,method:"PayLink",status:"pending"},
  {id:"TXN-2838",date:"Yesterday",client:"Nomsa Dlamini",amount:1400,fee:35.00,net:1365.00,method:"Card",status:"settled"},
  {id:"TXN-2837",date:"Yesterday",client:"Jessica vdB",amount:420,fee:10.50,net:409.50,method:"EFT",status:"settled"},
  {id:"TXN-2836",date:"2 days ago",client:"Amira Hassan",amount:680,fee:17.00,net:663.00,method:"Card",status:"settled"},
  {id:"TXN-2835",date:"2 days ago",client:"Keitumetse M.",amount:380,fee:9.50,net:370.50,method:"Card",status:"refunded"},
];
const DEMO_BIZZES = [
  {id:1,name:"Glow Beauty Studio",plan:"Growth",staff:5,rev:84320,com:2108,status:"active",loc:"Johannesburg"},
  {id:2,name:"The Nail Bar",plan:"Starter",staff:2,rev:28400,com:994,status:"active",loc:"Cape Town"},
  {id:3,name:"Serenity Wellness Spa",plan:"Professional",staff:12,rev:192000,com:2880,status:"active",loc:"Sandton"},
  {id:4,name:"Cuts & Curls",plan:"Starter",staff:3,rev:31200,com:1092,status:"active",loc:"Pretoria"},
  {id:5,name:"Pure Skin Clinic",plan:"Growth",staff:6,rev:95600,com:2390,status:"trial",loc:"Durban"},
];
const DEMO_INIT_CONVOS = [
  {id:1,name:"Thandi Nkosi",av:"TN",preview:"Thank you! See you at 9am",time:"08:42",unread:0,msgs:[{from:"client",text:"Hi, I want to book a haircut for tomorrow please?",time:"08:30"},{from:"bot",text:"Hi Thandi! Shall I send you a booking link for Ayesha?",time:"08:30"},{from:"client",text:"Yes please!",time:"08:31"},{from:"bot",text:"Book here: glow.flowdesk.co/book?ref=wa",time:"08:31",isLink:true},{from:"client",text:"Done! I booked for 9am tomorrow",time:"08:41"},{from:"bot",text:"Confirmed! 9am with Ayesha. R200 deposit received.",time:"08:41"},{from:"client",text:"Thank you! See you at 9am",time:"08:42"}]},
  {id:2,name:"Zintle Mabunda",av:"ZM",preview:"What are your prices for balayage?",time:"10:15",unread:2,msgs:[{from:"client",text:"Hello! What are your prices for balayage?",time:"10:14"},{from:"bot",text:"Balayage from R900 (short) to R1,800 (long). Want to book?",time:"10:14"},{from:"client",text:"What are your prices for balayage?",time:"10:15"}]},
  {id:3,name:"Priya Pillay",av:"PP",preview:"Payment link received, paying now",time:"09:58",unread:0,msgs:[{from:"bot",text:"Hi Priya! Your balance for today is R750.",time:"09:55"},{from:"bot",text:"pay.flowdesk.co/ref/PP-750-0509",time:"09:55",isLink:true},{from:"client",text:"Payment link received, paying now",time:"09:58"},{from:"bot",text:"Payment confirmed! See you at 10:00!",time:"09:59"}]},
];
const DEMO_STAFF = [
  {id:1,name:"Ayesha K.",role:"Senior Stylist",appts:3,rev:3170,rating:4.9,av:"AK",color:"#0694a2",days:["Mon","Tue","Wed","Thu","Fri"],hours:{s:"09:00",e:"17:00"}},
  {id:2,name:"Precious M.",role:"Nail Technician",appts:2,rev:700,rating:4.8,av:"PM",color:"#5a67d8",days:["Mon","Tue","Wed","Fri","Sat"],hours:{s:"09:00",e:"17:00"}},
  {id:3,name:"Lindiwe Z.",role:"Beauty Therapist",appts:2,rev:1430,rating:4.9,av:"LZ",color:"#2f855a",days:["Tue","Wed","Thu","Fri","Sat"],hours:{s:"09:00",e:"17:00"}},
  {id:4,name:"Thabo S.",role:"Stylist",appts:1,rev:380,rating:4.7,av:"TS",color:"#b7791f",days:["Mon","Wed","Thu","Fri"],hours:{s:"10:00",e:"18:00"}},
];
const DEMO_SERVICES = [
  {id:1,name:"Full Highlights + Blowdry",cat:"Hair",icon:"ti-scissors",dur:120,price:950,deposit:200,color:"#0694a2",buffer:15,staffIds:[1]},
  {id:2,name:"Balayage Full",cat:"Hair",icon:"ti-scissors",dur:180,price:1400,deposit:300,color:"#0694a2",buffer:15,staffIds:[1]},
  {id:3,name:"Colour + Cut",cat:"Hair",icon:"ti-scissors",dur:120,price:820,deposit:200,color:"#0694a2",buffer:15,staffIds:[1,4]},
  {id:4,name:"Hair Treatment",cat:"Hair",icon:"ti-scissors",dur:60,price:380,deposit:0,color:"#0694a2",buffer:10,staffIds:[1,4]},
  {id:5,name:"Classic Manicure",cat:"Nails",icon:"ti-sparkles",dur:45,price:280,deposit:0,color:"#5a67d8",buffer:10,staffIds:[2]},
  {id:6,name:"Gel Nails + Art",cat:"Nails",icon:"ti-sparkles",dur:60,price:420,deposit:0,color:"#5a67d8",buffer:10,staffIds:[2]},
  {id:7,name:"Luxury Facial + Massage",cat:"Skin",icon:"ti-heart",dur:90,price:750,deposit:150,color:"#2f855a",buffer:15,staffIds:[3]},
  {id:8,name:"Lash Extensions",cat:"Lashes",icon:"ti-eye",dur:90,price:680,deposit:200,color:"#2f855a",buffer:15,staffIds:[3]},
];
const WEEK_DAYS = ["Mon 11","Tue 12","Wed 13","Thu 14","Fri 15","Sat 16","Sun 17"];
const BOOKED_SLOTS = {10:["09:30","11:00","14:00"],11:["10:00","13:30","15:00"],12:["09:00","11:30","14:30"],14:["10:30","13:00","15:30"],15:["09:30","12:00","14:00"]};
const DEMO_INIT_APPTS = [
  {id:1,day:"Mon 11",start:540,dur:120,client:"Thandi Nkosi",serviceId:1,staffId:1,status:"confirmed",paid:true,amount:950},
  {id:2,day:"Mon 11",start:570,dur:45,client:"Sarah Mitchell",serviceId:5,staffId:2,status:"confirmed",paid:true,amount:280},
  {id:3,day:"Tue 12",start:600,dur:90,client:"Priya Pillay",serviceId:7,staffId:3,status:"in-progress",paid:false,amount:750},
  {id:4,day:"Tue 12",start:690,dur:180,client:"Nomsa Dlamini",serviceId:2,staffId:1,status:"confirmed",paid:false,amount:1400},
  {id:5,day:"Wed 13",start:720,dur:60,client:"Jessica van der Berg",serviceId:6,staffId:2,status:"confirmed",paid:false,amount:420},
  {id:6,day:"Wed 13",start:780,dur:60,client:"Keitumetse Mokoena",serviceId:4,staffId:4,status:"confirmed",paid:false,amount:380},
  {id:7,day:"Thu 14",start:630,dur:90,client:"Amira Hassan",serviceId:8,staffId:3,status:"confirmed",paid:false,amount:680},
  {id:8,day:"Fri 15",start:540,dur:120,client:"Thandi Nkosi",serviceId:1,staffId:1,status:"confirmed",paid:false,amount:950},
  {id:9,day:"Sat 16",start:600,dur:90,client:"Priya Pillay",serviceId:7,staffId:3,status:"confirmed",paid:false,amount:750},
];
const DEMO_ACC_ACCOUNTS = [
  {id:"1000",name:"Cash — FNB Business",type:"Asset",cat:"Current Assets",dr:48250,cr:0},
  {id:"1100",name:"Accounts Receivable",type:"Asset",cat:"Current Assets",dr:12400,cr:0},
  {id:"1200",name:"Inventory",type:"Asset",cat:"Current Assets",dr:8500,cr:0},
  {id:"1500",name:"Equipment",type:"Asset",cat:"Fixed Assets",dr:45000,cr:0},
  {id:"1501",name:"Accumulated Depreciation",type:"Asset",cat:"Fixed Assets",dr:0,cr:12000},
  {id:"2000",name:"Accounts Payable",type:"Liability",cat:"Current Liabilities",dr:0,cr:8600},
  {id:"2100",name:"VAT Payable",type:"Liability",cat:"Current Liabilities",dr:0,cr:4200},
  {id:"2500",name:"Business Loan — ABSA",type:"Liability",cat:"Long-term Liabilities",dr:0,cr:25000},
  {id:"3000",name:"Owner's Capital",type:"Equity",cat:"Equity",dr:0,cr:47000},
  {id:"3100",name:"Retained Earnings",type:"Equity",cat:"Equity",dr:0,cr:15100},
  {id:"4000",name:"Service Revenue",type:"Revenue",cat:"Revenue",dr:0,cr:84320},
  {id:"4100",name:"Product Sales",type:"Revenue",cat:"Revenue",dr:0,cr:12400},
  {id:"5000",name:"Salaries & Wages",type:"Expense",cat:"Expenses",dr:48000,cr:0},
  {id:"5100",name:"Rent",type:"Expense",cat:"Expenses",dr:18000,cr:0},
  {id:"5200",name:"Supplies",type:"Expense",cat:"Expenses",dr:8600,cr:0},
  {id:"5300",name:"Marketing",type:"Expense",cat:"Expenses",dr:3400,cr:0},
  {id:"5400",name:"Utilities",type:"Expense",cat:"Expenses",dr:2100,cr:0},
  {id:"5500",name:"Depreciation",type:"Expense",cat:"Expenses",dr:1500,cr:0},
];
const DEMO_JOURNAL = [
  {id:"JE-0081",date:"2026-05-09",desc:"Service revenue — Thandi Nkosi",dr:"1100",cr:"4000",amount:950,ref:"INV-0040"},
  {id:"JE-0082",date:"2026-05-09",desc:"Payment received — Thandi Nkosi",dr:"1000",cr:"1100",amount:950,ref:"TXN-2841"},
  {id:"JE-0083",date:"2026-05-09",desc:"Service revenue — Sarah Mitchell",dr:"1100",cr:"4000",amount:280,ref:"INV-0036"},
  {id:"JE-0084",date:"2026-05-07",desc:"Monthly salaries — May 2026",dr:"5000",cr:"2200",amount:24000,ref:"PAY-MAY"},
  {id:"JE-0085",date:"2026-05-07",desc:"Salaries paid via EFT",dr:"2200",cr:"1000",amount:24000,ref:"PAY-MAY"},
  {id:"JE-0086",date:"2026-05-01",desc:"Monthly rent — May 2026",dr:"5100",cr:"1000",amount:6000,ref:"RENT-MAY"},
  {id:"JE-0087",date:"2026-05-05",desc:"Inventory purchase",dr:"1200",cr:"2000",amount:3400,ref:"PO-0022"},
  {id:"JE-0088",date:"2026-05-08",desc:"Marketing — Instagram ads",dr:"5300",cr:"1000",amount:800,ref:"MKT-012"},
];
const DEMO_BANK_STMT = [
  {id:"B001",date:"2026-05-09",desc:"Card payment — Thandi N",amount:950,type:"CR",matched:false},
  {id:"B002",date:"2026-05-09",desc:"Card payment — Sarah M",amount:280,type:"CR",matched:false},
  {id:"B003",date:"2026-05-08",desc:"Debit — Instagram ads",amount:800,type:"DR",matched:false},
  {id:"B004",date:"2026-05-07",desc:"Payroll EFT",amount:24000,type:"DR",matched:false},
  {id:"B005",date:"2026-05-05",desc:"EFT — Belle Beauty Supplies",amount:3400,type:"DR",matched:false},
  {id:"B006",date:"2026-05-01",desc:"Debit order — rent",amount:6000,type:"DR",matched:false},
  {id:"B007",date:"2026-05-09",desc:"Bank interest earned",amount:350,type:"CR",matched:false},
];
const DEMO_BOOK_LEDGER = [
  {id:"L001",date:"2026-05-09",desc:"Payment received — Thandi",amount:950,type:"CR",matched:false},
  {id:"L002",date:"2026-05-09",desc:"Payment received — Sarah",amount:280,type:"CR",matched:false},
  {id:"L003",date:"2026-05-08",desc:"Marketing — Instagram",amount:800,type:"DR",matched:false},
  {id:"L004",date:"2026-05-07",desc:"Salaries paid May 2026",amount:24000,type:"DR",matched:false},
  {id:"L005",date:"2026-05-05",desc:"Supplier — Belle Beauty",amount:3400,type:"DR",matched:false},
  {id:"L006",date:"2026-05-01",desc:"Rent — May 2026",amount:6000,type:"DR",matched:false},
  {id:"L007",date:"2026-05-09",desc:"PayLink — Priya Pillay (transit)",amount:870,type:"CR",matched:false},
];
const DEMO_INIT_INVOICES = [
  {id:"INV-0041",client:"Priya Pillay",av:"PP",email:"priya.pillay@workcorp.co.za",address:"22 Commerce Park, Sandton",date:"2026-05-09",due:"2026-05-23",items:[{desc:"Luxury Facial + Massage",qty:1,rate:750},{desc:"Aromatherapy add-on",qty:1,rate:120}],taxPct:15,notes:"Corporate — PO #4421",status:"sent",payments:[{id:1,date:"2026-05-05",amount:400,method:"EFT",ref:"Deposit"}]},
  {id:"INV-0040",client:"Thandi Nkosi",av:"TN",email:"thandi.n@gmail.com",address:"14 Rosebank Ave, Johannesburg",date:"2026-05-07",due:"2026-05-21",items:[{desc:"Full Highlights + Blowdry",qty:1,rate:950}],taxPct:15,notes:"",status:"paid",payments:[{id:1,date:"2026-05-08",amount:1092.50,method:"Card",ref:"TXN-2840"}]},
  {id:"INV-0039",client:"Jessica van der Berg",av:"JV",email:"jess.vdb@gmail.com",address:"8 Oak Street, Bryanston",date:"2026-04-28",due:"2026-05-12",items:[{desc:"Gel Nails",qty:1,rate:280},{desc:"Nail Art",qty:1,rate:140}],taxPct:15,notes:"",status:"overdue"},
  {id:"INV-0038",client:"Amira Hassan",av:"AH",email:"amira.hassan@gmail.com",address:"55 Rivonia Rd, Sandton",date:"2026-04-22",due:"2026-05-06",items:[{desc:"Lash Extensions",qty:1,rate:680}],taxPct:15,notes:"",status:"paid"},
  {id:"INV-0037",client:"Nomsa Dlamini",av:"ND",email:"nomsa.d@gmail.com",address:"7 Main Reef Rd, Jo'burg",date:"2026-05-09",due:"2026-05-23",items:[{desc:"Balayage Full",qty:1,rate:1400}],taxPct:15,notes:"",status:"draft"},
];
const INVOICE_CLIENTS = [
  {name:"Priya Pillay",av:"PP",email:"priya.pillay@workcorp.co.za",address:"22 Commerce Park, Sandton"},
  {name:"Thandi Nkosi",av:"TN",email:"thandi.n@gmail.com",address:"14 Rosebank Ave, Johannesburg"},
  {name:"Jessica van der Berg",av:"JV",email:"jess.vdb@gmail.com",address:"8 Oak Street, Bryanston"},
  {name:"Amira Hassan",av:"AH",email:"amira.hassan@gmail.com",address:"55 Rivonia Rd, Sandton"},
  {name:"Nomsa Dlamini",av:"ND",email:"nomsa.d@gmail.com",address:"7 Main Reef Rd, Johannesburg"},
];
const DEMO_BOOK_SERVICES_PUB = [
  {id:1,name:"Full Highlights + Blowdry",cat:"Hair",icon:"ti-scissors",dur:120,price:950,desc:"Complete colour transformation with a professional blowdry finish."},
  {id:2,name:"Balayage Full",cat:"Hair",icon:"ti-scissors",dur:180,price:1400,desc:"Hand-painted colour for a natural, sun-kissed look."},
  {id:3,name:"Colour + Cut",cat:"Hair",icon:"ti-scissors",dur:120,price:820,desc:"Full colour service with precision cut and blowdry."},
  {id:4,name:"Classic Manicure",cat:"Nails",icon:"ti-sparkles",dur:45,price:280,desc:"Shape, cuticle care, and polish of your choice."},
  {id:5,name:"Gel Nails + Art",cat:"Nails",icon:"ti-sparkles",dur:60,price:420,desc:"Long-lasting gel polish with custom nail art design."},
  {id:6,name:"Luxury Facial + Massage",cat:"Skin",icon:"ti-heart",dur:90,price:750,desc:"Deep cleanse, exfoliation, mask and relaxing face massage."},
  {id:7,name:"Lash Extensions",cat:"Lashes",icon:"ti-eye",dur:90,price:680,desc:"Classic full set for a natural look."},
];
const DEMO_BOOK_STAFF_PUB = [
  {id:0,name:"No preference",role:"First available",av:"?"},
  {id:1,name:"Ayesha K.",role:"Senior Stylist",av:"AK"},
  {id:2,name:"Precious M.",role:"Nail Technician",av:"PM"},
  {id:3,name:"Lindiwe Z.",role:"Beauty Therapist",av:"LZ"},
  {id:4,name:"Thabo S.",role:"Stylist",av:"TS"},
];
function invPayments(inv){return inv.payments||[];}
function invPaid(inv){return invPayments(inv).reduce((s,p)=>s+Number(p.amount||0),0);}
function invBalance(inv){return Math.round((calcInv(inv).total-invPaid(inv))*100)/100;}
function calcInv(inv){const sub=inv.items.reduce((a,it)=>a+(it.qty||1)*it.rate,0);const tax=Math.round(sub*(inv.taxPct||15)/100*100)/100;return{subtotal:sub,tax,total:Math.round((sub+tax)*100)/100};}
function minToTime(m){const h=Math.floor(m/60);const mn=m%60;return(h<10?"0":"")+h+":"+(mn===0?"00":"30");}
function timeToMin(t){const[h,m]=t.split(":").map(Number);return h*60+m;}



/* ═══════════ SHARED UI LIBRARY (Wave + Sage + Acuity patterns) ═══════════ */

/* Sage: sortable / filterable / inline-editable data table */
function useSortable(rows, initialKey=null){
  const [sort,setSort]=useState({key:initialKey,dir:"asc"});
  const toggle=k=>setSort(s=>s.key===k?{key:k,dir:s.dir==="asc"?"desc":"asc"}:{key:k,dir:"asc"});
  const sorted=[...rows].sort((a,b)=>{
    if(!sort.key) return 0;
    const x=a[sort.key],y=b[sort.key];
    if(x==null) return 1; if(y==null) return -1;
    const n = typeof x==="number"&&typeof y==="number" ? x-y : String(x).localeCompare(String(y));
    return sort.dir==="asc"?n:-n;
  });
  return {sorted,sort,toggle};
}

function SortHeader({col,sort,toggle}){
  const active=sort.key===col.key;
  return <div onClick={()=>col.sortable!==false&&toggle(col.key)}
    style={{fontSize:9,fontWeight:700,color:active?C.p:C.sec,textTransform:"uppercase",
      letterSpacing:.4,cursor:col.sortable!==false?"pointer":"default",userSelect:"none",
      display:"flex",alignItems:"center",gap:3,justifyContent:col.align==="right"?"flex-end":"flex-start"}}>
    {col.label}
    {col.sortable!==false&&<Ic n={active?(sort.dir==="asc"?"ti-caret-up-filled":"ti-caret-down-filled"):"ti-selector"}
      size={9} style={{color:active?C.p:C.mut,opacity:active?1:.5}}/>}
  </div>;
}

/* Wave: click a cell, type, press Enter */
function EditCell({value,onSave,type="text",align="left",prefix=""}){
  const [editing,setEditing]=useState(false);
  const [val,setVal]=useState(value);
  useEffect(()=>{setVal(value)},[value]);
  function commit(){ setEditing(false); if(val!==value) onSave(type==="number"?Number(val):val); }
  if(editing) return <input autoFocus value={val} type={type}
    onChange={e=>setVal(e.target.value)} onBlur={commit}
    onKeyDown={e=>{if(e.key==="Enter")commit(); if(e.key==="Escape"){setVal(value);setEditing(false);}}}
    style={{width:"100%",fontSize:12,padding:"4px 6px",border:"1.5px solid "+C.p,borderRadius:5,
      outline:"none",textAlign:align,boxSizing:"border-box",fontFamily:"inherit"}}/>;
  return <div onClick={()=>setEditing(true)} title="Click to edit"
    style={{fontSize:12,color:C.text,textAlign:align,cursor:"text",padding:"4px 6px",
      borderRadius:5,border:"1.5px solid transparent"}}
    onMouseEnter={e=>{e.currentTarget.style.border="1.5px dashed "+C.border;e.currentTarget.style.background=C.s2;}}
    onMouseLeave={e=>{e.currentTarget.style.border="1.5px solid transparent";e.currentTarget.style.background="transparent";}}>
    {prefix}{value}
  </div>;
}

/* Sage: generic table with toolbar */
function DataTable({columns,rows,onEdit,onRowClick,selectedId,mob,emptyText="Nothing here yet"}){
  const {sorted,sort,toggle}=useSortable(rows,columns[0]?.key);
  const grid=columns.map(c=>c.width||"1fr").join(" ");
  if(!rows.length) return <div style={{padding:"32px 18px",textAlign:"center",color:C.sec,fontSize:13}}>{emptyText}</div>;
  if(mob) return <div>{sorted.map((r,i)=>
    <div key={r.id||i} onClick={()=>onRowClick&&onRowClick(r)}
      style={{padding:"12px 14px",borderTop:i?"1px solid "+C.border:"none",cursor:onRowClick?"pointer":"default"}}>
      {columns.slice(0,4).map(c=>
        <div key={c.key} style={{display:"flex",justifyContent:"space-between",padding:"2px 0"}}>
          <span style={{fontSize:11,color:C.sec}}>{c.label}</span>
          <span style={{fontSize:12,fontWeight:c.primary?700:400,color:C.text}}>
            {c.render?c.render(r):r[c.key]}</span>
        </div>)}
    </div>)}</div>;
  return <div>
    <div style={{display:"grid",gridTemplateColumns:grid,gap:8,padding:"8px 18px",
      background:C.s2,borderBottom:"1px solid "+C.border}}>
      {columns.map(c=><SortHeader key={c.key} col={c} sort={sort} toggle={toggle}/>)}
    </div>
    {sorted.map((r,i)=>
      <div key={r.id||i} onClick={()=>onRowClick&&onRowClick(r)}
        style={{display:"grid",gridTemplateColumns:grid,gap:8,padding:"7px 18px",
          borderTop:i?"1px solid "+C.border:"none",alignItems:"center",
          cursor:onRowClick?"pointer":"default",
          background:selectedId&&selectedId===r.id?C.pBg:"transparent"}}>
        {columns.map(c=><div key={c.key} onClick={e=>c.editable&&e.stopPropagation()}>
          {c.editable&&onEdit
            ? <EditCell value={r[c.key]} type={c.type} align={c.align} prefix={c.prefix||""}
                onSave={v=>onEdit(r,c.key,v)}/>
            : <div style={{fontSize:12,color:c.muted?C.sec:C.text,fontWeight:c.primary?600:400,
                textAlign:c.align||"left",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                {c.render?c.render(r):r[c.key]}</div>}
        </div>)}
      </div>)}
  </div>;
}

/* Sage: search + filter chips toolbar */
function Toolbar({search,setSearch,filters,active,setActive,action,onAction,placeholder="Search…"}){
  return <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
    <div style={{flex:1,minWidth:180,background:C.s1,border:"1px solid "+C.border,borderRadius:8,
      padding:"8px 12px",display:"flex",alignItems:"center",gap:8,boxShadow:C.sh}}>
      <Ic n="ti-search" size={13} style={{color:C.mut}}/>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={placeholder}
        style={{background:"none",border:"none",outline:"none",color:C.text,fontSize:12,width:"100%"}}/>
    </div>
    {(filters||[]).map(f=><button key={f} onClick={()=>setActive(f)}
      style={{padding:"7px 13px",borderRadius:20,border:"1px solid "+(active===f?C.p:C.border),
        background:active===f?C.p:C.s1,color:active===f?"#fff":C.sec,fontSize:12,
        fontWeight:active===f?600:400,cursor:"pointer",boxShadow:C.sh}}>{f}</button>)}
    {action&&<button onClick={onAction} style={{display:"flex",alignItems:"center",gap:6,
      padding:"8px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,
      fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40",whiteSpace:"nowrap"}}>
      <Ic n="ti-plus" size={13} style={{color:"#fff"}}/>{action}</button>}
  </div>;
}

/* Sage: slide-over detail drawer */
function Drawer({open,onClose,title,subtitle,children,accent=C.p,mob}){
  if(!open) return null;
  return <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,0,0,.25)",
    zIndex:80,display:"flex",justifyContent:"flex-end"}}>
    <div onClick={e=>e.stopPropagation()} style={{width:mob?"100%":380,background:"#fff",
      height:"100%",overflowY:"auto",boxShadow:"-8px 0 24px rgba(0,0,0,.12)",
      animation:"fdslide .18s ease-out"}}>
      <div style={{padding:"16px 20px",borderBottom:"1px solid "+C.border,
        background:accent+"12",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div><div style={{fontSize:15,fontWeight:800,color:C.text}}>{title}</div>
          {subtitle&&<div style={{fontSize:11,color:C.sec,marginTop:2}}>{subtitle}</div>}</div>
        <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",padding:4}}>
          <Ic n="ti-x" size={18} style={{color:C.sec}}/></button>
      </div>
      <div style={{padding:"16px 20px"}}>{children}</div>
      <style>{"@keyframes fdslide{from{transform:translateX(100%)}to{transform:translateX(0)}}"}</style>
    </div>
  </div>;
}

function DrawerRow({label,value,color}){
  return <div style={{display:"flex",justifyContent:"space-between",gap:12,fontSize:12,
    padding:"7px 0",borderBottom:"1px solid "+C.border}}>
    <span style={{color:C.sec}}>{label}</span>
    <span style={{color:color||C.text,fontWeight:600,textAlign:"right"}}>{value}</span>
  </div>;
}


/* ═══════════ DAILY ACTIVITY — replaces the manual sales spreadsheet ═══════════ */
const DEFAULT_DA_COLS=[
  {key:"date",label:"Date",width:"95px",type:"text"},
  {key:"name",label:"Name",width:"1.3fr",type:"text",primary:true},
  {key:"company",label:"Company",width:"1fr",type:"text"},
  {key:"paidVia",label:"Paid via",width:"100px",type:"text"},
  {key:"total",label:"Total Amount",width:"110px",type:"number",align:"right"},
  {key:"fnb",label:"FNB",width:"95px",type:"number",align:"right"},
  {key:"petty",label:"Petty Cash",width:"100px",type:"number",align:"right"},
  {key:"invNo",label:"Inv No",width:"95px",type:"text"},
  {key:"courierNo",label:"Courier No",width:"110px",type:"text"},
  {key:"collected",label:"Collected",width:"95px",type:"check"},
  {key:"processed",label:"Processed",width:"95px",type:"check"},
];
const DEMO_DAILY=[
  {id:1,date:"2026-08-03",name:"Thandi Nkosi",company:"—",paidVia:"Card",total:950,fnb:950,petty:0,invNo:"INV-0041",courierNo:"",collected:true,processed:true},
  {id:2,date:"2026-08-03",name:"Priya Pillay",company:"WorkCorp",paidVia:"EFT",total:750,fnb:750,petty:0,invNo:"INV-0042",courierNo:"CG4471",collected:false,processed:true},
  {id:3,date:"2026-08-03",name:"Sarah Mitchell",company:"—",paidVia:"Cash",total:280,fnb:0,petty:280,invNo:"INV-0043",courierNo:"",collected:true,processed:false},
];

function PageDailyActivity({mob}){
  const D=useData();
  const [cols,setCols]=useState(DEFAULT_DA_COLS);
  const [rows,setRows]=useState(DEMO_DAILY);
  const [adding,setAdding]=useState(false);
  const [newCol,setNewCol]=useState({label:"",type:"text"});
  const [day,setDay]=useState("2026-08-03");

  const shown=rows.filter(r=>r.date===day);
  const sum=k=>shown.reduce((s,r)=>s+(Number(r[k])||0),0);
  const edit=(row,key,val)=>setRows(rs=>rs.map(r=>r.id===row.id?{...r,[key]:val}:r));
  const addRow=()=>setRows(rs=>[...rs,{id:Date.now(),date:day,name:"",company:"",paidVia:"",
    total:0,fnb:0,petty:0,invNo:"",courierNo:"",collected:false,processed:false}]);
  function addColumn(){
    if(!newCol.label.trim()) return;
    const key="c_"+Date.now();
    setCols(cs=>[...cs,{key,label:newCol.label,width:"110px",type:newCol.type,
      align:newCol.type==="number"?"right":"left"}]);
    setRows(rs=>rs.map(r=>({...r,[key]:newCol.type==="number"?0:newCol.type==="check"?false:""})));
    setNewCol({label:"",type:"text"}); setAdding(false);
  }
  const removeCol=k=>setCols(cs=>cs.filter(c=>c.key!==k));
  const grid=cols.map(c=>c.width).join(" ")+" 40px";

  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(4,1fr)",gap:mob?10:14,marginBottom:16}}>
      <KPI mob={mob} label="Sales Today" value={shown.length} color={C.p} icon="ti-receipt"/>
      <KPI mob={mob} label="Total Taken" value={"R"+sum("total").toLocaleString()} color={C.g} icon="ti-cash"/>
      <KPI mob={mob} label="FNB" value={"R"+sum("fnb").toLocaleString()} color={C.v} icon="ti-building-bank"/>
      <KPI mob={mob} label="Petty Cash" value={"R"+sum("petty").toLocaleString()} color={C.a} icon="ti-coin"/>
    </div>

    <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
      <input type="date" value={day} onChange={e=>setDay(e.target.value)}
        style={{padding:"8px 12px",borderRadius:8,border:"1px solid "+C.border,fontSize:13,
          background:C.s1,color:C.text,outline:"none",boxShadow:C.sh}}/>
      <button onClick={addRow} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",
        borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,
        cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
        <Ic n="ti-plus" size={13} style={{color:"#fff"}}/>Add Sale</button>
      <button onClick={()=>setAdding(a=>!a)} style={{display:"flex",alignItems:"center",gap:6,
        padding:"8px 14px",borderRadius:8,background:C.s1,border:"1px solid "+C.border,
        color:C.sec,fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:C.sh}}>
        <Ic n="ti-table-plus" size={13} style={{color:C.sec}}/>Add Column</button>
      <button style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:8,
        background:C.s1,border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer",
        boxShadow:C.sh,marginLeft:"auto"}}>
        <Ic n="ti-download" size={13} style={{color:C.sec}}/>Export</button>
    </div>

    {adding&&<Card style={{marginBottom:12,padding:"14px 18px"}}>
      <div style={{display:"flex",gap:10,alignItems:"flex-end",flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:180}}>
          <div style={{fontSize:11,color:C.sec,marginBottom:5}}>Column name</div>
          <input autoFocus value={newCol.label} onChange={e=>setNewCol(n=>({...n,label:e.target.value}))}
            onKeyDown={e=>e.key==="Enter"&&addColumn()}
            placeholder="e.g. Deposit, Consultant, Notes"
            style={{width:"100%",padding:"9px 12px",borderRadius:8,border:"1px solid "+C.border,
              fontSize:13,outline:"none",boxSizing:"border-box"}}/>
        </div>
        <div>
          <div style={{fontSize:11,color:C.sec,marginBottom:5}}>Type</div>
          <select value={newCol.type} onChange={e=>setNewCol(n=>({...n,type:e.target.value}))}
            style={{padding:"9px 12px",borderRadius:8,border:"1px solid "+C.border,fontSize:13,
              background:"#fff",outline:"none"}}>
            <option value="text">Text</option><option value="number">Amount</option>
            <option value="check">Tick box</option>
          </select>
        </div>
        <button onClick={addColumn} style={{padding:"10px 18px",borderRadius:8,background:C.p,
          border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>Add</button>
        <button onClick={()=>setAdding(false)} style={{padding:"10px 14px",borderRadius:8,
          background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer"}}>Cancel</button>
      </div>
    </Card>}

    <Card style={{overflowX:"auto"}}>
      <div style={{minWidth:1100}}>
        <div style={{display:"grid",gridTemplateColumns:grid,gap:6,padding:"9px 16px",
          background:C.s2,borderBottom:"1px solid "+C.border}}>
          {cols.map(c=><div key={c.key} style={{fontSize:9,fontWeight:700,color:C.sec,
            textTransform:"uppercase",letterSpacing:.4,display:"flex",alignItems:"center",gap:4,
            justifyContent:c.align==="right"?"flex-end":"flex-start"}}>
            {c.label}
            {c.key.startsWith("c_")&&<span onClick={()=>removeCol(c.key)} title="Remove column"
              style={{cursor:"pointer",color:C.mut}}>×</span>}
          </div>)}
          <div/>
        </div>
        {shown.map((r,i)=><div key={r.id} style={{display:"grid",gridTemplateColumns:grid,gap:6,
          padding:"5px 16px",borderTop:i?"1px solid "+C.border:"none",alignItems:"center"}}>
          {cols.map(c=><div key={c.key}>
            {c.type==="check"
              ? <div onClick={()=>edit(r,c.key,!r[c.key])} style={{width:18,height:18,borderRadius:4,
                  border:"1.5px solid "+(r[c.key]?C.g:C.border),background:r[c.key]?C.g:"#fff",
                  cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto"}}>
                  {r[c.key]&&<Ic n="ti-check" size={11} style={{color:"#fff"}}/>}</div>
              : <EditCell value={r[c.key]} type={c.type==="number"?"number":"text"}
                  align={c.align} prefix={c.type==="number"?"R":""}
                  onSave={v=>edit(r,c.key,v)}/>}
          </div>)}
          <button onClick={()=>setRows(rs=>rs.filter(x=>x.id!==r.id))}
            style={{background:"none",border:"none",cursor:"pointer",color:C.mut,fontSize:14}}>×</button>
        </div>)}
        {!shown.length&&<div style={{padding:"28px",textAlign:"center",color:C.sec,fontSize:13}}>
          No sales recorded for this day — click "Add Sale" to start.</div>}
        {shown.length>0&&<div style={{display:"grid",gridTemplateColumns:grid,gap:6,padding:"10px 16px",
          background:C.s2,borderTop:"2px solid "+C.border}}>
          {cols.map(c=><div key={c.key} style={{fontSize:12,fontWeight:800,color:C.text,
            textAlign:c.align==="right"?"right":"left"}}>
            {c.type==="number"?"R"+sum(c.key).toLocaleString():c.key==="date"?"TOTAL":""}</div>)}
          <div/>
        </div>}
      </div>
    </Card>
    <div style={{fontSize:11,color:C.mut,marginTop:8}}>
      Click any cell to edit. "Add Column" creates your own columns — they save per business.
    </div>
  </div>;
}

/* ═══════════ ENQUIRIES ═══════════ */
const DEMO_ENQUIRIES=[
  {id:1,enqDate:"2026-08-01",contactDate:"2026-08-02",name:"Lerato M.",email:"lerato@example.com",
   number:"+27 82 111 2233",interest:"Lash Course",comment:"Wants Sept intake, sent brochure",status:"contacted"},
  {id:2,enqDate:"2026-08-02",contactDate:"",name:"Ayesha B.",email:"ayesha@example.com",
   number:"+27 83 444 5566",interest:"Luxury Facial",comment:"Asked about pricing",status:"new"},
  {id:3,enqDate:"2026-07-28",contactDate:"2026-07-29",name:"Nadia K.",email:"nadia@example.com",
   number:"+27 71 777 8899",interest:"Microblading Course",comment:"Booked consultation",status:"converted"},
];
function PageEnquiries({mob}){
  const [rows,setRows]=useState(DEMO_ENQUIRIES);
  const [search,setSearch]=useState("");
  const [filter,setFilter]=useState("All");
  const shown=rows.filter(r=>
    (filter==="All"||r.status===filter.toLowerCase())&&
    (r.name.toLowerCase().includes(search.toLowerCase())||
     r.interest.toLowerCase().includes(search.toLowerCase())));
  const edit=(row,key,val)=>setRows(rs=>rs.map(r=>r.id===row.id?{...r,[key]:val}:r));
  const addRow=()=>setRows(rs=>[{id:Date.now(),enqDate:new Date().toISOString().slice(0,10),
    contactDate:"",name:"",email:"",number:"",interest:"",comment:"",status:"new"},...rs]);
  const cols=[
    {key:"enqDate",label:"Date of Enquiry",width:"120px",editable:true},
    {key:"contactDate",label:"Contact Date",width:"115px",editable:true},
    {key:"name",label:"Name",width:"1.2fr",primary:true,editable:true},
    {key:"email",label:"Email",width:"1.4fr",editable:true,muted:true},
    {key:"number",label:"Number",width:"140px",editable:true},
    {key:"interest",label:"Course / Treatment",width:"1.3fr",editable:true},
    {key:"comment",label:"Comment",width:"1.6fr",editable:true,muted:true},
    {key:"status",label:"Status",width:"110px",render:r=><Tag label={r.status}/>},
  ];
  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(3,1fr)":"repeat(3,1fr)",gap:mob?10:14,marginBottom:16}}>
      <KPI mob={mob} label="New Enquiries" value={rows.filter(r=>r.status==="new").length} color={C.a} icon="ti-mail"/>
      <KPI mob={mob} label="Contacted" value={rows.filter(r=>r.status==="contacted").length} color={C.p} icon="ti-phone"/>
      <KPI mob={mob} label="Converted" value={rows.filter(r=>r.status==="converted").length} color={C.g} icon="ti-circle-check"/>
    </div>
    <Toolbar search={search} setSearch={setSearch} filters={["All","New","Contacted","Converted"]}
      active={filter} setActive={setFilter} action="Add Enquiry" onAction={addRow}
      placeholder="Search enquiries…"/>
    <Card style={{overflowX:"auto"}}>
      <div style={{minWidth:1050}}>
        <DataTable columns={cols} rows={shown} onEdit={edit}
          emptyText="No enquiries yet — click Add Enquiry"/>
      </div>
    </Card>
    <div style={{fontSize:11,color:C.mut,marginTop:8}}>Click any cell to edit inline.</div>
  </div>;
}


/* ═══════════ PER-THERAPIST PRICING ═══════════ */
/* staffId -> serviceId -> price. Falls back to the service's base price. */
const DEMO_STAFF_PRICES={1:{1:1100,3:950},2:{5:280,6:420},3:{7:850,8:750},4:{3:700,4:340}};
function priceFor(staffId,service,table){
  const t=table||DEMO_STAFF_PRICES;
  const p=t&&t[staffId]&&t[staffId][service?.id];
  return p!=null?p:(service?.price||0);
}

function PageStaffPricing({mob}){
  const D=useData();
  const services=D.services||[], staff=D.staff||[];
  const [prices,setPrices]=useState(DEMO_STAFF_PRICES);
  const set=(staffId,svcId,val)=>setPrices(p=>({...p,[staffId]:{...(p[staffId]||{}),[svcId]:Number(val)}}));
  const grid="1.6fr "+staff.map(()=>"110px").join(" ");
  return <div>
    <div style={{background:C.pBg,border:"1px solid "+C.p+"30",borderRadius:9,padding:"11px 14px",
      marginBottom:14,fontSize:12,color:C.p,display:"flex",alignItems:"center",gap:8}}>
      <Ic n="ti-info-circle" size={14} style={{color:C.p}}/>
      Each therapist can charge their own price. Blank cells use the standard service price.
    </div>
    <Card style={{overflowX:"auto"}}><div style={{minWidth:640}}>
      <div style={{display:"grid",gridTemplateColumns:grid,gap:8,padding:"10px 18px",
        background:C.s2,borderBottom:"1px solid "+C.border}}>
        <div style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>Service</div>
        {staff.map(s=><div key={s.id} style={{textAlign:"right"}}>
          <div style={{fontSize:10,fontWeight:700,color:s.color}}>{s.name}</div>
          <div style={{fontSize:9,color:C.sec}}>{s.role}</div></div>)}
      </div>
      {services.map((sv,i)=>
        <div key={sv.id} style={{display:"grid",gridTemplateColumns:grid,gap:8,padding:"7px 18px",
          borderTop:i?"1px solid "+C.border:"none",alignItems:"center"}}>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:C.text}}>{sv.name}</div>
            <div style={{fontSize:10,color:C.sec}}>Standard R{sv.price} · {sv.dur}min</div>
          </div>
          {staff.map(s=>{
            const custom=prices[s.id]&&prices[s.id][sv.id];
            return <div key={s.id}>
              <EditCell value={custom??sv.price} type="number" align="right" prefix="R"
                onSave={v=>set(s.id,sv.id,v)}/>
              {custom!=null&&custom!==sv.price&&
                <div style={{fontSize:8,color:custom>sv.price?C.g:C.a,textAlign:"right"}}>
                  {custom>sv.price?"+":""}{Math.round((custom/sv.price-1)*100)}%</div>}
            </div>;
          })}
        </div>)}
    </div></Card>
    <div style={{fontSize:11,color:C.mut,marginTop:8}}>
      Click any price to change it. These prices appear automatically when booking with that therapist.
    </div>
  </div>;
}


/* ═══════════ CLIENT DETAIL — treatments, notes, photos ═══════════ */
const DEMO_TREATMENTS={
  default:[
    {id:1,date:"2026-07-12",service:"Full Highlights + Blowdry",staff:"Ayesha K.",amount:950,
     notes:"Used 9.1 + 10.2, 30 vol. Client wants cooler tone next time. No scalp irritation.",photos:[]},
    {id:2,date:"2026-06-20",service:"Luxury Facial + Massage",staff:"Lindiwe Z.",amount:750,
     notes:"Mild congestion T-zone. Recommended salicylic cleanser.",photos:[]},
    {id:3,date:"2026-05-30",service:"Classic Manicure",staff:"Precious M.",amount:280,
     notes:"Gel removal, nail beds healthy.",photos:[]},
  ]};

function ClientDetail({c,D}){
  const [tab,setTab]=useState("details");
  const [treatments,setTreatments]=useState(DEMO_TREATMENTS.default);
  const [openT,setOpenT]=useState(null);
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  const storageOn=typeof D.uploadPhoto==="function";

  const upcoming=(D.appts||[]).filter(a=>a.client===c.name&&a.status!=="completed");
  const allPhotos=treatments.flatMap(t=>(t.photos||[]).map(p=>({...t,photo:p})));

  async function addPhotos(treatmentId,fileList){
    const files=Array.from(fileList||[]); if(!files.length) return;
    setErr(""); setBusy(true);
    try{
      const added=[];
      for(const file of files){
        if(!file.type.startsWith("image/")) continue;
        if(storageOn){
          const url=await D.uploadPhoto(file,c.id,treatmentId);
          added.push({id:Date.now()+Math.random(),url,name:file.name});
        }else{
          added.push({id:Date.now()+Math.random(),url:URL.createObjectURL(file),
            name:file.name,local:true});
        }
      }
      setTreatments(ts=>ts.map(t=>t.id===treatmentId?{...t,photos:[...(t.photos||[]),...added]}:t));
    }catch(e){ setErr(e.message||"Upload failed"); }
    finally{ setBusy(false); }
  }
  const saveNote=(id,val)=>setTreatments(ts=>ts.map(t=>t.id===id?{...t,notes:val}:t));

  const TabBtn=({id,label,count})=>
    <button onClick={()=>setTab(id)} style={{flex:1,padding:"8px 4px",borderRadius:7,border:"none",
      background:tab===id?C.p:"transparent",color:tab===id?"#fff":C.sec,fontSize:11,
      fontWeight:tab===id?700:600,cursor:"pointer"}}>
      {label}{count!=null&&count>0?` (${count})`:""}</button>;

  return <>
    <div style={{display:"flex",gap:3,background:C.s2,borderRadius:9,padding:3,marginBottom:14}}>
      <TabBtn id="details" label="Details"/>
      <TabBtn id="treatments" label="Treatments" count={treatments.length}/>
      <TabBtn id="photos" label="Photos" count={allPhotos.length}/>
    </div>

    {tab==="details"&&<>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
        {[["Visits",c.visits],["Lifetime","R"+(c.ltv||0).toLocaleString()],
          ["Avg Spend","R"+(c.avg||0)],["Status",c.status]].map(x=>
          <div key={x[0]} style={{background:C.s2,border:"1px solid "+C.border,borderRadius:8,padding:"9px 12px"}}>
            <div style={{fontSize:9,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>{x[0]}</div>
            <div style={{fontSize:15,fontWeight:800,color:C.p}}>{x[1]}</div></div>)}
      </div>
      <DrawerRow label="Email" value={c.email}/>
      <DrawerRow label="Phone" value={c.phone||"—"}/>
      <DrawerRow label="Cellphone" value={c.cell||c.phone||"—"}/>
      <DrawerRow label="Company" value={c.company||"—"}/>
      <DrawerRow label="Last visit" value={c.last}/>
      <div style={{fontSize:10,fontWeight:700,color:C.sec,textTransform:"uppercase",
        letterSpacing:.5,margin:"16px 0 7px"}}>Upcoming</div>
      {upcoming.length?upcoming.map(a=>
        <div key={a.id} style={{display:"flex",justifyContent:"space-between",padding:"8px 11px",
          background:C.pBg,borderRadius:8,marginBottom:6,fontSize:12}}>
          <span style={{color:C.p,fontWeight:600}}>{a.day} · {minToTime(a.start)}</span>
          <span style={{color:C.text,fontWeight:700}}>R{a.amount}</span></div>)
        :<div style={{fontSize:12,color:C.mut}}>No upcoming appointments</div>}
      {c.notes&&<div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:8,
        padding:11,marginTop:14,fontSize:11,color:C.text,lineHeight:1.6}}>{c.notes}</div>}
    </>}

    {tab==="treatments"&&<div>
      {treatments.map(t=>{const open=openT===t.id;
        return <div key={t.id} style={{border:"1px solid "+C.border,borderRadius:9,
          marginBottom:8,overflow:"hidden"}}>
          <div onClick={()=>setOpenT(open?null:t.id)}
            style={{padding:"11px 13px",cursor:"pointer",background:open?C.pBg:"#fff",
              display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div><div style={{fontSize:12,fontWeight:700,color:C.text}}>{t.service}</div>
              <div style={{fontSize:10,color:C.sec}}>{t.date} · {t.staff}</div></div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              {(t.photos||[]).length>0&&<span style={{fontSize:10,color:C.p,fontWeight:700}}>
                <Ic n="ti-photo" size={11} style={{color:C.p}}/> {t.photos.length}</span>}
              <span style={{fontSize:12,fontWeight:800,color:C.text}}>R{t.amount}</span>
              <Ic n={open?"ti-chevron-up":"ti-chevron-down"} size={13} style={{color:C.mut}}/>
            </div>
          </div>
          {open&&<div style={{padding:"12px 13px",borderTop:"1px solid "+C.border}}>
            <div style={{fontSize:10,fontWeight:700,color:C.sec,textTransform:"uppercase",
              letterSpacing:.5,marginBottom:6}}>Treatment notes</div>
            <textarea value={t.notes} onChange={e=>saveNote(t.id,e.target.value)}
              placeholder="Products used, formulas, skin reaction, what to do next time…"
              style={{width:"100%",minHeight:70,padding:10,borderRadius:8,fontSize:12,
                border:"1px solid "+C.border,outline:"none",boxSizing:"border-box",
                fontFamily:"inherit",lineHeight:1.5,resize:"vertical"}}/>
            <div style={{display:"flex",gap:7,flexWrap:"wrap",margin:"10px 0"}}>
              {(t.photos||[]).map(p=>
                <img key={p.id} src={p.url} alt={p.name}
                  style={{width:64,height:64,objectFit:"cover",borderRadius:7,
                    border:"1px solid "+C.border}}/>)}
              <label style={{width:64,height:64,borderRadius:7,border:"1.5px dashed "+C.border,
                display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
                cursor:busy?"wait":"pointer",gap:2,background:C.s2}}>
                <Ic n="ti-camera-plus" size={17} style={{color:C.mut}}/>
                <span style={{fontSize:8,color:C.mut}}>{busy?"…":"Add"}</span>
                <input type="file" accept="image/*" multiple capture="environment" disabled={busy}
                  onChange={e=>{addPhotos(t.id,e.target.files); e.target.value="";}}
                  style={{display:"none"}}/>
              </label>
            </div>
            {err&&<div style={{fontSize:11,color:C.r}}>{err}</div>}
            {!storageOn&&<div style={{fontSize:10,color:C.a,background:C.aBg,borderRadius:6,
              padding:"6px 9px",marginTop:4}}>
              Photo storage isn't connected yet — images show here but won't be saved permanently.</div>}
          </div>}
        </div>;})}
      {!treatments.length&&<div style={{fontSize:12,color:C.mut,textAlign:"center",padding:20}}>
        No treatments recorded yet</div>}
    </div>}

    {tab==="photos"&&<div>
      {allPhotos.length?<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:7}}>
        {allPhotos.map((x,i)=>
          <div key={i} style={{position:"relative"}}>
            <img src={x.photo.url} alt="" style={{width:"100%",aspectRatio:"1",objectFit:"cover",
              borderRadius:8,border:"1px solid "+C.border}}/>
            <div style={{fontSize:8,color:C.sec,marginTop:3,overflow:"hidden",
              textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.date} · {x.service}</div>
          </div>)}
      </div>:<div style={{textAlign:"center",padding:"30px 16px",color:C.mut}}>
        <Ic n="ti-photo-off" size={28} style={{color:C.border}}/>
        <div style={{fontSize:12,marginTop:8}}>No photos yet</div>
        <div style={{fontSize:11,marginTop:4}}>Add them from the Treatments tab</div>
      </div>}
    </div>}
  </>;
}


/* ═══════════ DATA IMPORT — bring businesses over from Sage / Wave / Xero / Excel ═══════════ */
function parseCSV(text){
  const out=[]; let row=[]; let field=""; let inQ=false;
  text=String(text).replace(/^\uFEFF/,"");
  for(let i=0;i<text.length;i++){
    const ch=text[i], nx=text[i+1];
    if(inQ){
      if(ch==='"'&&nx==='"'){field+='"';i++;}
      else if(ch==='"'){inQ=false;}
      else field+=ch;
    }else{
      if(ch==='"'){inQ=true;}
      else if(ch===','){row.push(field);field="";}
      else if(ch==='\r'&&nx==='\n'){row.push(field);field="";out.push(row);row=[];i++;}
      else if(ch==='\n'||ch==='\r'){row.push(field);field="";out.push(row);row=[];}
      else field+=ch;
    }
  }
  if(field.length||row.length){row.push(field);out.push(row);}
  return out.filter(r=>r.some(c=>String(c).trim()!==""));
}
function toNum(v){
  if(v==null||v==="")return 0;
  const n=parseFloat(String(v).replace(/[R$€£\s,]/g,"").replace(/[()]/g,""));
  return isNaN(n)?0:(String(v).includes("(")?-n:n);
}
/* what each import type needs, plus the header names other systems use */
const IMPORT_TYPES={
  clients:{label:"Clients & Contacts",icon:"ti-users",table:"clients",
    fields:[
      {key:"name",label:"Full name",required:true,aliases:["name","client","customer","customer name","client name","contact","contact name","display name","full name","company name"]},
      {key:"email",label:"Email",aliases:["email","e-mail","email address","customer email"]},
      {key:"phone",label:"Phone",aliases:["phone","telephone","tel","phone number","work phone","landline"]},
      {key:"cellphone",label:"Cellphone",aliases:["cell","cellphone","mobile","mobile number","cell number","cell phone"]},
      {key:"company",label:"Company",aliases:["company","business","organisation","organization","account name"]},
      {key:"notes",label:"Notes",aliases:["notes","note","comment","comments","memo"]},
    ]},
  products:{label:"Products & Stock",icon:"ti-package",table:"products",
    fields:[
      {key:"name",label:"Product name",required:true,aliases:["name","product","item","description","item name","product name","item description"]},
      {key:"sku",label:"SKU / Code",aliases:["sku","code","item code","product code","stock code","barcode","reference"]},
      {key:"category",label:"Category",aliases:["category","type","group","item group","product category"]},
      {key:"cost",label:"Cost price",aliases:["cost","cost price","unit cost","purchase price","buy price"]},
      {key:"price",label:"Sell price",aliases:["price","sell price","unit price","sales price","selling price","retail","rate"]},
      {key:"qty_on_hand",label:"Quantity",aliases:["qty","quantity","stock","on hand","qty on hand","stock on hand","quantity on hand"]},
      {key:"reorder_point",label:"Reorder level",aliases:["reorder","reorder point","reorder level","minimum","min stock","low stock"]},
    ]},
  services:{label:"Services & Pricing",icon:"ti-scissors",table:"services",
    fields:[
      {key:"name",label:"Service name",required:true,aliases:["name","service","treatment","description","service name","item"]},
      {key:"category",label:"Category",aliases:["category","type","group","department"]},
      {key:"duration_minutes",label:"Duration (min)",aliases:["duration","minutes","time","length","duration minutes","mins"]},
      {key:"price",label:"Price",required:true,aliases:["price","rate","amount","unit price","cost","fee","selling price"]},
      {key:"deposit_amount",label:"Deposit",aliases:["deposit","booking fee","prepayment"]},
    ]},
  suppliers:{label:"Suppliers",icon:"ti-truck",table:"suppliers",
    fields:[
      {key:"name",label:"Supplier name",required:true,aliases:["name","supplier","vendor","supplier name","vendor name","company"]},
      {key:"contact_email",label:"Email",aliases:["email","e-mail","contact email","email address"]},
      {key:"phone",label:"Phone",aliases:["phone","tel","telephone","contact number","mobile"]},
      {key:"payment_terms",label:"Payment terms",aliases:["terms","payment terms","credit terms"]},
      {key:"balance_owed",label:"Balance owed",aliases:["balance","owed","outstanding","amount due","balance due","payable"]},
    ]},
};
const norm=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
function autoMap(headers,fields){
  const map={};
  fields.forEach(f=>{
    const hit=headers.findIndex(h=>f.aliases.some(a=>norm(a)===norm(h)));
    const loose=hit===-1?headers.findIndex(h=>f.aliases.some(a=>norm(h).includes(norm(a))&&norm(a).length>3)):-1;
    const idx=hit!==-1?hit:loose;
    if(idx!==-1) map[f.key]=idx;
  });
  return map;
}

function PageImport({mob}){
  const D=useData();
  const [type,setType]=useState("clients");
  const [raw,setRaw]=useState("");
  const [rows,setRows]=useState(null);
  const [map,setMap]=useState({});
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState(null);
  const cfg=IMPORT_TYPES[type];

  function load(text){
    const parsed=parseCSV(text);
    if(parsed.length<2){ setResult({error:"That file needs a header row and at least one row of data."}); return; }
    setRows(parsed); setMap(autoMap(parsed[0],cfg.fields)); setResult(null);
  }
  function onFile(e){
    const f=e.target.files?.[0]; if(!f) return;
    const r=new FileReader();
    r.onload=()=>{ setRaw(String(r.result)); load(String(r.result)); };
    r.readAsText(f);
  }
  function reset(){ setRows(null); setMap({}); setRaw(""); setResult(null); }

  const headers=rows?rows[0]:[];
  const body=rows?rows.slice(1):[];
  const missing=cfg.fields.filter(f=>f.required&&map[f.key]==null);

  function buildRecords(){
    return body.map((r,i)=>{
      const rec={_row:i+2};
      cfg.fields.forEach(f=>{
        const idx=map[f.key];
        if(idx==null) return;
        const v=(r[idx]??"").trim();
        rec[f.key]=["cost","price","qty_on_hand","reorder_point","duration_minutes",
          "deposit_amount","balance_owed"].includes(f.key)?toNum(v):v;
      });
      return rec;
    }).filter(r=>String(r.name||"").trim()!=="");
  }
  const preview=rows?buildRecords():[];

  async function doImport(){
    setBusy(true); setResult(null);
    const records=buildRecords().map(({_row,...r})=>r);
    if(!D.importRows){
      setResult({demo:true,count:records.length});
      setBusy(false); return;
    }
    try{
      const res=await D.importRows(cfg.table,records);
      setResult({ok:true,count:res?.count??records.length});
      D.reload&&D.reload();
    }catch(e){ setResult({error:e.message||"Import failed"}); }
    finally{ setBusy(false); }
  }

  function template(){
    const head=cfg.fields.map(f=>f.label).join(",");
    const blob=new Blob([head+"\n"],{type:"text/csv"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob); a.download=type+"-template.csv"; a.click();
  }

  const box={border:"2px dashed "+C.border,borderRadius:12,padding:"28px 20px",textAlign:"center",
    background:C.s2};

  return <div>
    <div style={{background:C.pBg,border:"1px solid "+C.p+"30",borderRadius:9,padding:"12px 15px",
      marginBottom:16,fontSize:12,color:C.p,lineHeight:1.6}}>
      <strong>Bringing a business across?</strong> Export a CSV from their current system
      (Sage, Wave, Xero, QuickBooks or Excel all do this), then drop it in below.
      Column names are matched automatically — you can correct any it gets wrong.
    </div>

    <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
      {Object.entries(IMPORT_TYPES).map(([k,v])=>
        <button key={k} onClick={()=>{setType(k);reset();}}
          style={{display:"flex",alignItems:"center",gap:7,padding:"9px 15px",borderRadius:9,
            cursor:"pointer",border:"1.5px solid "+(type===k?C.p:C.border),
            background:type===k?C.pBg:C.s1,color:type===k?C.p:C.sec,
            fontSize:12,fontWeight:type===k?700:500,boxShadow:C.sh}}>
          <Ic n={v.icon} size={14} style={{color:type===k?C.p:C.sec}}/>{v.label}</button>)}
    </div>

    {!rows&&<Card style={{padding:20}}>
      <label style={{...box,display:"block",cursor:"pointer"}}>
        <Ic n="ti-file-upload" size={34} style={{color:C.p}}/>
        <div style={{fontSize:15,fontWeight:700,color:C.text,marginTop:10}}>
          Choose a CSV file</div>
        <div style={{fontSize:12,color:C.sec,marginTop:4}}>
          Exported from Sage, Wave, Xero, QuickBooks or Excel</div>
        <input type="file" accept=".csv,text/csv" onChange={onFile} style={{display:"none"}}/>
      </label>
      <div style={{textAlign:"center",margin:"14px 0 10px",fontSize:12,color:C.mut}}>or</div>
      <textarea value={raw} onChange={e=>setRaw(e.target.value)}
        placeholder="Paste CSV text here…"
        style={{width:"100%",minHeight:90,padding:12,borderRadius:9,fontSize:12,
          border:"1px solid "+C.border,outline:"none",boxSizing:"border-box",
          fontFamily:"monospace",resize:"vertical"}}/>
      <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
        <button onClick={()=>raw.trim()&&load(raw)} style={{padding:"9px 18px",borderRadius:8,
          background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>
          Read pasted text</button>
        <button onClick={template} style={{padding:"9px 16px",borderRadius:8,background:C.s1,
          border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer"}}>
          <Ic n="ti-download" size={12} style={{color:C.sec}}/> Download blank template</button>
      </div>
      {result?.error&&<div style={{marginTop:12,padding:"10px 13px",borderRadius:8,
        background:C.rBg,border:"1px solid "+C.r+"35",color:C.r,fontSize:12}}>{result.error}</div>}
    </Card>}

    {rows&&<>
      <Card style={{marginBottom:14}}>
        <CardHead title="Match the columns"
          sub={body.length+" rows found · "+headers.length+" columns in the file"}/>
        <div style={{padding:"14px 18px"}}>
          {cfg.fields.map(f=>{
            const idx=map[f.key];
            const ok=idx!=null;
            return <div key={f.key} style={{display:"flex",alignItems:"center",gap:12,
              padding:"8px 0",borderBottom:"1px solid "+C.border}}>
              <div style={{width:150,fontSize:12,fontWeight:600,color:C.text}}>
                {f.label}{f.required&&<span style={{color:C.r}}> *</span>}</div>
              <Ic n="ti-arrow-right" size={13} style={{color:C.mut}}/>
              <select value={idx==null?"":idx}
                onChange={e=>setMap(m=>({...m,[f.key]:e.target.value===""?null:Number(e.target.value)}))}
                style={{flex:1,padding:"7px 10px",borderRadius:7,fontSize:12,outline:"none",
                  background:"#fff",border:"1px solid "+(ok?C.g+"55":f.required?C.r+"55":C.border)}}>
                <option value="">— not imported —</option>
                {headers.map((h,i)=><option key={i} value={i}>{h}</option>)}
              </select>
              {ok&&<Ic n="ti-check" size={14} style={{color:C.g}}/>}
            </div>;})}
        </div>
      </Card>

      {missing.length>0&&<div style={{padding:"11px 14px",borderRadius:8,background:C.rBg,
        border:"1px solid "+C.r+"35",color:C.r,fontSize:12,marginBottom:14}}>
        Still needed: {missing.map(f=>f.label).join(", ")} — pick the matching column above.</div>}

      <Card style={{marginBottom:14}}>
        <CardHead title="Preview" sub={"First 5 of "+preview.length+" records that will be created"}/>
        <div style={{overflowX:"auto"}}>
          <div style={{minWidth:600}}>
            <div style={{display:"grid",gridTemplateColumns:`repeat(${cfg.fields.length},1fr)`,
              gap:8,padding:"8px 16px",background:C.s2,borderBottom:"1px solid "+C.border}}>
              {cfg.fields.map(f=><div key={f.key} style={{fontSize:9,fontWeight:700,color:C.sec,
                textTransform:"uppercase",letterSpacing:.4}}>{f.label}</div>)}
            </div>
            {preview.slice(0,5).map((r,i)=>
              <div key={i} style={{display:"grid",gridTemplateColumns:`repeat(${cfg.fields.length},1fr)`,
                gap:8,padding:"8px 16px",borderTop:i?"1px solid "+C.border:"none"}}>
                {cfg.fields.map(f=><div key={f.key} style={{fontSize:11,color:C.text,
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                  {r[f.key]===""||r[f.key]==null?<span style={{color:C.mut}}>—</span>:String(r[f.key])}</div>)}
              </div>)}
            {!preview.length&&<div style={{padding:20,textAlign:"center",color:C.sec,fontSize:12}}>
              No usable rows — check the name column is mapped.</div>}
          </div>
        </div>
      </Card>

      {result?.ok&&<div style={{padding:"12px 15px",borderRadius:9,background:C.gBg,
        border:"1px solid "+C.g+"40",color:"#276749",fontSize:13,fontWeight:600,marginBottom:14}}>
        Imported {result.count} {cfg.label.toLowerCase()} successfully.</div>}
      {result?.demo&&<div style={{padding:"12px 15px",borderRadius:9,background:C.aBg,
        border:"1px solid "+C.a+"40",color:"#92400e",fontSize:12,marginBottom:14}}>
        Preview only — {result.count} records are ready, but this browser isn't connected to a
        database right now, so nothing was saved.</div>}
      {result?.error&&<div style={{padding:"12px 15px",borderRadius:9,background:C.rBg,
        border:"1px solid "+C.r+"40",color:C.r,fontSize:12,marginBottom:14}}>{result.error}</div>}

      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        <button onClick={reset} style={{padding:"11px 18px",borderRadius:8,background:C.s1,
          border:"1px solid "+C.border,color:C.sec,fontSize:13,cursor:"pointer"}}>
          Start over</button>
        <button onClick={doImport} disabled={busy||!!missing.length||!preview.length}
          style={{padding:"11px 24px",borderRadius:8,border:"none",fontSize:13,fontWeight:700,
            background:(busy||missing.length||!preview.length)?C.s3:C.p,
            color:(busy||missing.length||!preview.length)?C.mut:"#fff",
            cursor:(busy||missing.length||!preview.length)?"default":"pointer"}}>
          {busy?"Importing…":`Import ${preview.length} ${cfg.label.toLowerCase()}`}</button>
      </div>
    </>}
  </div>;
}

/* ─── Nav structure ──────────────────────────────────────────────────────── */
const NAV_GROUPS = [
  {label:"OVERVIEW",items:[
    {id:"dashboard",icon:"ti-layout-dashboard",label:"Dashboard"},
    {id:"clients",icon:"ti-users",label:"Clients"},
    {id:"whatsapp",icon:"ti-brand-whatsapp",label:"WhatsApp",badge:2},
    {id:"marketing",icon:"ti-speakerphone",label:"Marketing"},
  {id:"import",icon:"ti-file-import",label:"Import Data"},
  ]},
  {label:"SCHEDULING",items:[
    {id:"calendar",icon:"ti-calendar",label:"Calendar"},
    {id:"appointments",icon:"ti-calendar-event",label:"Appointments"},
    {id:"services",icon:"ti-scissors",label:"Services"},
    {id:"staff",icon:"ti-users-group",label:"Staff & Hours"},
  ]},
  {label:"FINANCE",items:[
    {id:"payments",icon:"ti-credit-card",label:"Payments"},
    {id:"invoices",icon:"ti-file-invoice",label:"Invoices"},
    {id:"accounting",icon:"ti-report-analytics",label:"Accounting"},
  ]},
];

/* ─── Shared atoms ───────────────────────────────────────────────────────── */
function Ic({n,size=16,style:{}}={style:{}}){return <i className={"ti "+n} style={{fontSize:size,lineHeight:1,...(arguments[0]?.style||{})}} aria-hidden/>;}
function Av({i,size=34}){const bg=AVC[i]||"#0694a2";return <div style={{width:size,height:size,borderRadius:"50%",background:bg+"20",border:"1.5px solid "+bg+"45",display:"flex",alignItems:"center",justifyContent:"center",fontSize:Math.round(size*.33),fontWeight:700,color:bg,flexShrink:0}}>{i}</div>;}
function Tag({label}){const m={VIP:[C.aBg,"#92400e"],Regular:[C.pBg,C.p],New:[C.gBg,"#276749"],"At-Risk":[C.oBg,"#9a3412"],Inactive:[C.s3,C.sec],Nails:[C.vBg,C.v],Facial:[C.pBg,C.p],Hair:[C.pBg,C.p],Lashes:[C.pBg,C.t||C.p],confirmed:[C.gBg,"#276749"],completed:[C.gBg,"#276749"],"in-progress":[C.pBg,C.p],pending:[C.aBg,"#92400e"],cancelled:[C.rBg,C.r],settled:[C.gBg,"#276749"],refunded:[C.rBg,C.r],active:[C.gBg,"#276749"],"at-risk":[C.oBg,"#9a3412"],inactive:[C.s3,C.sec],trial:[C.pBg,C.p],Starter:[C.s3,C.sec],Growth:[C.pBg,C.p],Professional:[C.vBg,C.v],sent:[C.pBg,C.p],paid:[C.gBg,"#276749"],draft:[C.s3,C.sec],overdue:[C.rBg,C.r]};const s=m[label]||[C.s3,C.sec];return <span style={{fontSize:10,fontWeight:700,padding:"2px 9px",borderRadius:20,background:s[0],color:s[1],whiteSpace:"nowrap",display:"inline-block"}}>{label}</span>;}
function KPI({label,value,sub,color,icon,delta,mob}){return <div style={{background:C.s1,border:"1px solid "+C.border,borderLeft:"3px solid "+color,borderRadius:10,padding:mob?"12px 14px":"16px 20px",flex:1,minWidth:mob?0:140,boxShadow:C.sh}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:mob?6:10}}><div style={{fontSize:10,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.6}}>{label}</div>{icon&&<div style={{width:mob?24:28,height:mob?24:28,borderRadius:7,background:color+"15",display:"flex",alignItems:"center",justifyContent:"center"}}><Ic n={icon} size={mob?12:14} style={{color}}/></div>}</div><div style={{fontSize:mob?18:24,fontWeight:800,color:C.text,letterSpacing:-.5}}>{value}</div>{sub&&<div style={{fontSize:10,color:C.sec,marginTop:4}}>{sub}</div>}{delta&&<div style={{fontSize:11,fontWeight:600,color:delta.startsWith("+")?C.g:C.r,marginTop:4}}>{delta}</div>}</div>;}
function CT({active,payload,label}){if(!active||!payload?.length) return null;return <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:8,padding:"10px 14px",fontSize:12,boxShadow:C.shM}}><div style={{color:C.sec,marginBottom:6,fontWeight:600}}>{label}</div>{payload.map((p,i)=><div key={i} style={{color:p.color||C.p,fontWeight:700,marginBottom:2}}>{p.name}: {typeof p.value==="number"&&p.value>100?"R"+Number(p.value||0).toLocaleString():p.value}</div>)}</div>;}
function Card({children,style={}}){return <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:10,boxShadow:C.sh,...style}}>{children}</div>;}
function CardHead({title,sub,action,onAction}){return <div style={{padding:"14px 20px",borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{title}</div>{sub&&<div style={{fontSize:11,color:C.sec,marginTop:1}}>{sub}</div>}</div>{action&&<button onClick={onAction} style={{fontSize:11,fontWeight:600,color:C.p,background:"none",border:"none",cursor:"pointer"}}>{action}</button>}</div>;}
const inp={background:C.s1,border:"1px solid "+C.border,borderRadius:8,padding:"9px 12px",color:C.text,fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"inherit",width:"100%"};

/* ─── DASHBOARD ──────────────────────────────────────────────────────────── */
function PageDashBiz({setSection,setBookingPage,mob}){
  const D=useData();
  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(4,1fr)",gap:mob?10:14,marginBottom:20}}>
      <KPI mob={mob} label="Revenue (paid)" value={"R"+(D.appts||[]).filter(a=>a.paid).reduce((t,a)=>t+Number(a.amount||0),0).toLocaleString()} sub={((D.appts||[]).length)+" appointments"} color={C.p} icon="ti-cash"/>
      <KPI mob={mob} label="Appointments" value={(D.appts||[]).length} sub={(D.appts||[]).filter(a=>a.status==="confirmed").length+" confirmed"} color={C.v} icon="ti-calendar"/>
      <KPI mob={mob} label="Clients" value={(D.clients||[]).length} sub="on your books" color={C.g} icon="ti-users"/>
      <KPI mob={mob} label="Unpaid" value={"R"+(D.appts||[]).filter(a=>!a.paid&&a.status!=="cancelled").reduce((t,a)=>t+Number(a.amount||0),0).toLocaleString()} sub="awaiting payment" color={C.a} icon="ti-clock"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 290px",gap:14,marginBottom:14}}>
      <Card><CardHead title="Revenue Trend" sub="Last 7 weeks"/>
        <div style={{padding:"12px 20px 8px"}}>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={revData} margin={{top:4,right:4,bottom:0,left:-20}}>
              <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.p} stopOpacity={.12}/><stop offset="95%" stopColor={C.p} stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="d" tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>"R"+Math.round(v/1000)+"k"}/>
              <Tooltip content={<CT/>}/>
              <Area type="monotone" dataKey="r" name="Revenue" stroke={C.p} strokeWidth={2.5} fill="url(#tg)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card><CardHead title="Staff Today"/>
        {(D.staff||[]).map(s=>{
          const mine=(D.appts||[]).filter(a=>a.staffId===s.id&&a.status!=="cancelled");
          const rev=mine.reduce((t,a)=>t+Number(a.amount||0),0);
          return <div key={s.id||s.name} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 20px",borderBottom:"1px solid "+C.border}}>
          <Av i={s.av} size={30}/><div style={{flex:1,minWidth:0}}><div style={{fontSize:12,fontWeight:600,color:C.text}}>{s.name}</div><div style={{fontSize:10,color:C.sec}}>{mine.length} appts · R{rev.toLocaleString()}</div></div>
          <div style={{fontSize:11,fontWeight:700,color:C.a}}>{s.role||""}</div>
        </div>;})}
      </Card>
    </div>
    <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:14,marginBottom:14}}>
      <Card><CardHead title="Today's Schedule" sub="9 May 2026" action="View all" onAction={()=>setSection("appointments")}/>
        {D.bookings.slice(0,5).map(b=><div key={b.id} style={{display:"flex",gap:10,alignItems:"center",padding:"9px 20px",borderBottom:"1px solid "+C.border}}>
          <div style={{fontSize:11,fontWeight:600,width:36,color:b.status==="in-progress"?C.p:C.mut}}>{b.time}</div>
          <Av i={b.av} size={28}/><div style={{flex:1,minWidth:0}}><div style={{fontSize:12,fontWeight:600,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.client}</div><div style={{fontSize:10,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.service}</div></div>
          <Tag label={b.status}/>
        </div>)}
      </Card>
      <Card><CardHead title="Smart Insights" sub="Recommended actions"/>
        {[{icon:"ti-cake",msg:"Priya Pillay's birthday in 3 days",action:"Offer",color:C.a},{icon:"ti-alert-triangle",msg:"Keitumetse hasn't booked in 3 weeks",action:"Re-engage",color:C.o},{icon:"ti-package",msg:"Keratin stock: only 2 units left",action:"Reorder",color:C.r},{icon:"ti-message-circle",msg:"Cara cancelled — win her back",action:"WA",color:C.v}].map((ins,i)=>
          <div key={i} style={{display:"flex",gap:12,alignItems:"center",padding:"10px 20px",borderBottom:"1px solid "+C.border}}>
            <div style={{width:30,height:30,borderRadius:8,background:ins.color+"12",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n={ins.icon} size={14} style={{color:ins.color}}/></div>
            <div style={{flex:1,fontSize:12,color:C.text}}>{ins.msg}</div>
            <button style={{fontSize:10,fontWeight:600,padding:"4px 10px",background:ins.color+"10",border:"1px solid "+ins.color+"25",borderRadius:20,color:ins.color,cursor:"pointer"}}>{ins.action}</button>
          </div>
        )}
      </Card>
    </div>
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
      {[["ti-plus","New Booking","calendar"],["ti-send","WA Reminder","whatsapp"],["ti-file-invoice","Invoice","invoices"],["ti-report-analytics","Accounts","accounting"],["ti-speakerphone","Campaign","marketing"]].map(it=>
        <button key={it[1]} onClick={()=>setSection(it[2])} style={{display:"flex",alignItems:"center",gap:6,padding:"9px 16px",borderRadius:8,background:C.s1,border:"1px solid "+C.border,color:C.p,fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:C.sh}}>
          <Ic n={it[0]} size={14} style={{color:C.p}}/>{it[1]}
        </button>
      )}
      <button onClick={()=>setBookingPage(true)} style={{display:"flex",alignItems:"center",gap:6,padding:"9px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
        <Ic n="ti-world" size={14} style={{color:"#fff"}}/>Client Booking Page
      </button>
    </div>
  </div>;
}
function PageDashPlatform(){
  const D=useData();
  const totRev=D.businesses.reduce((a,b)=>a+b.rev,0),totCom=D.businesses.reduce((a,b)=>a+b.com,0);
  return <div>
    <div style={{background:C.pBg,border:"1px solid "+C.pL+"60",borderRadius:8,padding:"10px 16px",marginBottom:16,display:"flex",gap:8,alignItems:"center"}}>
      <Ic n="ti-crown" size={15} style={{color:C.p}}/><span style={{fontSize:12,color:C.p,fontWeight:600}}>Platform Owner View — all businesses, subscriptions and commission earnings</span>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:16}}>
      <KPI label="Active Businesses" value="143" sub="+12 this month" color={C.p} icon="ti-building-store"/>
      <KPI label="Platform MRR" value="R98K" color={C.v} icon="ti-trending-up"/>
      <KPI label="Commission (May)" value="R23.6K" color={C.g} icon="ti-coins"/>
      <KPI label="Total Volume" value="R944K" color={C.a} icon="ti-chart-bar"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 240px",gap:14,marginBottom:14}}>
      <Card><CardHead title="Platform Revenue Growth" sub="Subscriptions vs Commission (R thousands)"/>
        <div style={{padding:"12px 20px 8px"}}>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={platData} margin={{top:4,right:4,bottom:0,left:-20}}>
              <XAxis dataKey="m" tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>"R"+v+"k"}/>
              <Tooltip content={<CT/>}/>
              <Bar dataKey="sub" name="Subscriptions" fill={C.p} radius={[4,4,0,0]}/>
              <Bar dataKey="com" name="Commission" fill={C.v} radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card><CardHead title="Plan Split"/>
        <div style={{padding:"12px 16px"}}>
          <ResponsiveContainer width="100%" height={100}>
            <PieChart><Pie data={[{name:"Starter",value:68},{name:"Growth",value:54},{name:"Professional",value:18},{name:"Enterprise",value:3}]} cx="50%" cy="50%" innerRadius={28} outerRadius={44} dataKey="value" stroke="none">
              <Cell fill={C.mut}/><Cell fill={C.p}/><Cell fill={C.v}/><Cell fill={C.a}/>
            </Pie><Tooltip content={<CT/>}/></PieChart>
          </ResponsiveContainer>
          {[["Starter","68",C.sec],["Growth","54",C.p],["Professional","18",C.v],["Enterprise","3",C.a]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"4px 0",borderTop:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{fontWeight:700,color:it[2]}}>{it[1]}</span></div>)}
        </div>
      </Card>
    </div>
    <Card><CardHead title="All Businesses"/>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
        <thead><tr style={{background:C.s2}}>{["Business","Location","Plan","Revenue","Commission","Status"].map(h=><th key={h} style={{padding:"9px 16px",textAlign:"left",color:C.sec,fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:.4}}>{h}</th>)}</tr></thead>
        <tbody>{D.businesses.map(b=><tr key={b.id} style={{borderTop:"1px solid "+C.border}}>
          <td style={{padding:"11px 16px",color:C.text,fontWeight:600}}>{b.name}</td>
          <td style={{padding:"11px 16px",color:C.sec}}>{b.loc}</td>
          <td style={{padding:"11px 16px"}}><Tag label={b.plan}/></td>
          <td style={{padding:"11px 16px",color:C.text,fontWeight:600}}>R{Number(b.rev||0).toLocaleString()}</td>
          <td style={{padding:"11px 16px",color:C.p,fontWeight:700}}>R{Number(b.com||0).toLocaleString()}</td>
          <td style={{padding:"11px 16px"}}><Tag label={b.status}/></td>
        </tr>)}
        <tr style={{background:C.pBg,borderTop:"1px solid "+C.border}}>
          <td colSpan={3} style={{padding:"11px 16px",color:C.p,fontWeight:700,fontSize:11}}>TOTALS</td>
          <td style={{padding:"11px 16px",color:C.text,fontWeight:800}}>R{totRev.toLocaleString()}</td>
          <td style={{padding:"11px 16px",color:C.p,fontWeight:800}}>R{totCom.toLocaleString()}</td><td/>
        </tr></tbody>
      </table>
    </Card>
  </div>;
}

/* ─── CALENDAR ───────────────────────────────────────────────────────────── */
/* lays overlapping appointments out side-by-side, Google/Acuity style */
function layoutDay(list){
  const items=[...list].sort((a,b)=>a.start-b.start||a.dur-b.dur);
  const out=[]; let cluster=[]; let clusterEnd=-1;
  const flush=()=>{
    if(!cluster.length) return;
    const cols=[];                                  // each col holds its last end time
    cluster.forEach(a=>{
      let ci=cols.findIndex(end=>end<=a.start);
      if(ci===-1){ ci=cols.length; cols.push(0); }
      cols[ci]=a.start+a.dur;
      a._col=ci;
    });
    cluster.forEach(a=>{ a._cols=cols.length; out.push(a); });
    cluster=[]; clusterEnd=-1;
  };
  items.forEach(a=>{
    if(cluster.length && a.start>=clusterEnd) flush();
    cluster.push({...a});
    clusterEnd=Math.max(clusterEnd,a.start+a.dur);
  });
  flush();
  return out;
}

function WeekCalendar({appts,onSlot,onAppt,onMove}){
  const D=useData();
  const [only,setOnly]=useState(null);   // null = all therapists
  const [hov,setHov]=useState(null);
  const [drag,setDrag]=useState(null);
  const [ghost,setGhost]=useState(null);
  const SH=44,STA=8,END=19,TOT=(END-STA)*SH,GUT=58;
  const services=D.services||[], staff=D.staff||[];
  const snap=y=>Math.max(0,Math.min((END-STA)*60-30,Math.round((y/SH)*60/30)*30));
  const hhmm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");

  function startDrag(e,a){
    e.stopPropagation(); e.preventDefault();
    const st=staff.find(s=>s.id===a.staffId)||{};
    setDrag({id:a.id,dur:a.dur,client:a.client,color:st.color||C.p});
  }
  function overDay(e,day){
    const r=e.currentTarget.getBoundingClientRect();
    const min=STA*60+snap(e.clientY-r.top);
    if(drag) setGhost({day,min}); else setHov({day,min});
  }
  function drop(day){
    if(drag&&ghost&&onMove) onMove(drag.id,ghost.day,ghost.min);
    setDrag(null); setGhost(null);
  }

  return <div style={{overflowX:"auto"}} onMouseUp={()=>{setDrag(null);setGhost(null);}}>
    <div style={{minWidth:840,userSelect:drag?"none":"auto"}}>

      <div style={{display:"flex",gap:14,padding:"0 0 10px "+GUT+"px",flexWrap:"wrap",alignItems:"center"}}>
        <button onClick={()=>setOnly(null)} style={{display:"flex",alignItems:"center",gap:5,
          padding:"4px 11px",borderRadius:16,cursor:"pointer",
          border:"1px solid "+(!only?C.p:C.border),background:!only?C.p:"#fff"}}>
          <Ic n="ti-users" size={11} style={{color:!only?"#fff":C.sec}}/>
          <span style={{fontSize:10,fontWeight:700,color:!only?"#fff":C.sec}}>All therapists</span>
        </button>
        {staff.map(s=>{const on=only===s.id;
          return <button key={s.id} onClick={()=>setOnly(on?null:s.id)}
            title={"View only "+s.name}
            style={{display:"flex",alignItems:"center",gap:5,padding:"4px 11px",borderRadius:16,
              cursor:"pointer",border:"1px solid "+(on?s.color:C.border),
              background:on?s.color:"#fff"}}>
            <div style={{width:9,height:9,borderRadius:3,background:on?"#fff":s.color}}/>
            <span style={{fontSize:10,color:on?"#fff":C.sec,fontWeight:on?700:600}}>{s.name}</span>
          </button>;})}
        {drag&&<span style={{fontSize:10,color:C.p,fontWeight:700,marginLeft:"auto"}}>
          Drop on a day to reschedule</span>}
      </div>

      <div style={{display:"grid",gridTemplateColumns:GUT+"px repeat(7,1fr)",
        borderBottom:"2px solid "+C.border,background:C.s1}}>
        <div/>
        {WEEK_DAYS.map(d=><div key={d} style={{padding:"9px 6px",borderLeft:"1px solid "+C.border,
          textAlign:"center"}}>
          <div style={{fontSize:10,fontWeight:700,color:C.sec,textTransform:"uppercase",
            letterSpacing:.5}}>{d.split(" ")[0]}</div>
          <div style={{fontSize:18,fontWeight:500,color:C.text,lineHeight:1.1}}>{d.split(" ")[1]}</div>
        </div>)}
      </div>

      <div style={{display:"grid",gridTemplateColumns:GUT+"px repeat(7,1fr)",position:"relative"}}>

        {/* time gutter — its own column, so labels can never clip */}
        <div style={{position:"relative",height:TOT,background:C.s1}}>
          {Array.from({length:END-STA+1}).map((_,i)=>
            <div key={i} style={{position:"absolute",top:i*SH-7,right:8,fontSize:10,
              color:C.mut,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"}}>
              {String(STA+i).padStart(2,"0")}:00</div>)}
        </div>

        {WEEK_DAYS.map(day=>{
          const laid=layoutDay(appts.filter(a=>a.day===day&&(!only||a.staffId===only)));
          return <div key={day}
            onMouseMove={e=>overDay(e,day)}
            onMouseLeave={()=>!drag&&setHov(null)}
            onMouseUp={()=>drop(day)}
            onClick={e=>{ if(drag) return;
              const r=e.currentTarget.getBoundingClientRect();
              onSlot&&onSlot(day,STA*60+snap(e.clientY-r.top)); }}
            style={{position:"relative",height:TOT,borderLeft:"1px solid "+C.border,
              background:C.s1,cursor:drag?"grabbing":"pointer"}}>

            {/* hour gridlines */}
            {Array.from({length:END-STA+1}).map((_,i)=>
              <div key={i} style={{position:"absolute",top:i*SH,left:0,right:0,
                borderTop:"1px solid "+C.border,pointerEvents:"none"}}/>)}

            {!drag&&hov&&hov.day===day&&
              <div style={{position:"absolute",left:3,right:3,top:((hov.min-STA*60)/60)*SH,
                height:SH/2,background:C.pDim,borderRadius:6,border:"1px dashed "+C.p,
                zIndex:4,pointerEvents:"none",display:"flex",alignItems:"center",paddingLeft:8}}>
                <span style={{fontSize:9,color:C.p,fontWeight:700}}>{hhmm(hov.min)}</span></div>}

            {drag&&ghost&&ghost.day===day&&
              <div style={{position:"absolute",left:3,right:3,top:((ghost.min-STA*60)/60)*SH,
                height:Math.max((drag.dur/60)*SH-3,22),background:drag.color+"33",
                border:"2px dashed "+drag.color,borderRadius:7,zIndex:9,pointerEvents:"none",
                padding:"3px 6px"}}>
                <div style={{fontSize:9,fontWeight:800,color:drag.color}}>{hhmm(ghost.min)}</div>
                <div style={{fontSize:8,color:drag.color}}>{drag.client}</div></div>}

            {laid.map(a=>{
              const svc=services.find(s=>s.id===a.serviceId)||{};
              const st=staff.find(s=>s.id===a.staffId)||{};
              const col=st.color||C.p;
              const top=((a.start-STA*60)/60)*SH;
              const h=Math.max((a.dur/60)*SH-3,22);
              const n=a._cols||1, i=a._col||0;
              const wPct=100/n;
              const dragging=drag&&drag.id===a.id;
              const narrow=n>1;
              return <div key={a.id}
                onMouseDown={e=>startDrag(e,a)}
                onClick={e=>{e.stopPropagation(); if(!drag) onAppt&&onAppt(a);}}
                title={`${a.client} · ${svc.name||""} · ${hhmm(a.start)}`}
                style={{position:"absolute",top:top+2,height:h,
                  left:`calc(${i*wPct}% + 3px)`,
                  width:`calc(${wPct}% - ${n>1?5:6}px)`,
                  background:"#fff",borderLeft:"3px solid "+col,
                  border:"1px solid "+col+"55",borderLeftWidth:3,
                  borderRadius:6,padding:narrow?"2px 4px":"3px 7px",
                  cursor:"grab",zIndex:dragging?2:5,overflow:"hidden",
                  opacity:dragging?.35:1,
                  boxShadow:"0 1px 3px rgba(0,0,0,.10)"}}>
                <div style={{fontSize:9,fontWeight:700,color:C.text,lineHeight:1.25,
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.client}</div>
                {h>34&&!narrow&&<div style={{fontSize:8,color:C.sec,overflow:"hidden",
                  textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{svc.name}</div>}
                {h>48&&<div style={{fontSize:8,color:col,fontWeight:600}}>{hhmm(a.start)}</div>}
              </div>;
            })}
          </div>;
        })}
      </div>
    </div>
  </div>;
}
function PageCalendar({appts,setAppts,showNewAppt,setShowNewAppt,setNewSlot}){
  const D=useData();
  const [selAppt,setSelAppt]=useState(null);
  const [status,setStatus]=useState("");
  function handleAppt(a){setSelAppt(a);setStatus(a.status);}
  return <div style={{display:"flex"}}>
    <div style={{flex:1,minWidth:0}}>
      <div style={{display:"flex",gap:10,padding:"12px 20px",borderBottom:"1px solid "+C.border,alignItems:"center",background:C.s1}}>
        <div style={{flex:1,fontSize:13,fontWeight:600,color:C.text}}>Week of 11–17 May 2026</div>
        <div style={{display:"flex",gap:4,fontSize:12,color:C.sec}}>
          {D.staff.map(s=><div key={s.id} style={{display:"flex",alignItems:"center",gap:5,padding:"4px 10px",borderRadius:20,background:s.color+"12",border:"1px solid "+s.color+"30"}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:s.color}}/><span style={{fontSize:10,color:s.color,fontWeight:600}}>{s.name.split(" ")[0]}</span>
          </div>)}
        </div>
        <button onClick={()=>setShowNewAppt(true)} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
          <Ic n="ti-plus" size={14} style={{color:"#fff"}}/>New
        </button>
      </div>
      <WeekCalendar appts={appts} onSlot={(day,min)=>{setNewSlot({day,min});setShowNewAppt(true);}} onAppt={handleAppt} onMove={(id,day,start)=>setAppts(p=>p.map(a=>a.id===id?{...a,day,start}:a))}/>
    </div>
    {selAppt&&<div style={{width:320,flexShrink:0,background:C.s1,borderLeft:"1px solid "+C.border}}>
      <div style={{padding:"14px 18px",borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between",alignItems:"center",background:(D.staff.find(s=>s.id===selAppt.staffId)||{}).color+"12"}}>
        <div><div style={{fontSize:14,fontWeight:800,color:C.text}}>{selAppt.client}</div><div style={{fontSize:11,color:C.sec}}>{selAppt.day} · {minToTime(selAppt.start)}</div></div>
        <button onClick={()=>setSelAppt(null)} style={{background:"none",border:"none",cursor:"pointer"}}><Ic n="ti-x" size={16} style={{color:C.sec}}/></button>
      </div>
      <div style={{padding:"16px 18px"}}>
        {[["Service",(D.services.find(s=>s.id===selAppt.serviceId)||{}).name||"—"],["Staff",(D.staff.find(s=>s.id===selAppt.staffId)||{}).name||"—"],["Time",minToTime(selAppt.start)+" – "+minToTime(selAppt.start+selAppt.dur)],["Amount","R"+selAppt.amount],["Payment",selAppt.paid?"Paid":"Unpaid"]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"7px 0",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{color:it[0]==="Payment"?(selAppt.paid?C.g:C.r):C.text,fontWeight:600}}>{it[1]}</span></div>)}
        <div style={{marginTop:14}}>
          <div style={{fontSize:11,fontWeight:700,color:C.sec,marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>Status</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {["confirmed","in-progress","completed","cancelled"].map(s=><button key={s} onClick={()=>setStatus(s)} style={{padding:"5px 10px",borderRadius:6,border:"1px solid "+(status===s?C.p:C.border),background:status===s?C.pBg:C.s2,color:status===s?C.p:C.sec,fontSize:10,fontWeight:status===s?700:400,cursor:"pointer"}}>{s}</button>)}
          </div>
        </div>
        <div style={{display:"flex",gap:8,marginTop:16}}>
          <button style={{flex:1,padding:"8px",borderRadius:8,background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,fontSize:11,fontWeight:600,cursor:"pointer"}}>WhatsApp</button>
          <button onClick={()=>{setAppts(p=>p.map(a=>a.id===selAppt.id?{...a,status}:a));setSelAppt(null);}} style={{flex:2,padding:"8px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>Save</button>
        </div>
      </div>
    </div>}
  </div>;
}

/* ─── APPOINTMENTS LIST ──────────────────────────────────────────────────── */
function PageAppointments({appts,setAppts,onNew}){
  const D=useData();
  const [filter,setFilter]=useState("all");
  const shown=filter==="all"?appts:appts.filter(a=>a.status===filter);
  const totRev=shown.reduce((s,a)=>s+a.amount,0);
  function ci(id){setAppts(p=>p.map(a=>a.id===id?{...a,status:"in-progress"}:a));}
  function cp(id){setAppts(p=>p.map(a=>a.id===id?{...a,status:"completed",paid:true}:a));}
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:16}}>
      <KPI label="Total Revenue" value={"R"+totRev.toLocaleString()} sub={shown.length+" appointments"} color={C.p} icon="ti-cash"/>
      <KPI label="Collected" value={"R"+shown.filter(a=>a.paid).reduce((s,a)=>s+a.amount,0).toLocaleString()} color={C.g} icon="ti-circle-check"/>
      <KPI label="Outstanding" value={"R"+shown.filter(a=>!a.paid&&a.status!=="cancelled").reduce((s,a)=>s+a.amount,0).toLocaleString()} color={C.a} icon="ti-clock"/>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,gap:10}}>
      <div style={{display:"flex",gap:6}}>
        {[["all","All"],["confirmed","Confirmed"],["in-progress","Live"],["completed","Done"],["cancelled","Cancelled"]].map(it=>
          <button key={it[0]} onClick={()=>setFilter(it[0])} style={{padding:"6px 14px",borderRadius:6,border:"1px solid "+(filter===it[0]?C.p:C.border),background:filter===it[0]?C.pBg:C.s1,color:filter===it[0]?C.p:C.sec,fontSize:12,fontWeight:filter===it[0]?600:400,cursor:"pointer",boxShadow:C.sh}}>{it[1]}</button>
        )}
      </div>
      <button onClick={onNew} style={{display:"flex",alignItems:"center",gap:6,padding:"9px 18px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
        <Ic n="ti-plus" size={14} style={{color:"#fff"}}/>New Appointment
      </button>
    </div>
    <Card>
      <div style={{display:"grid",gridTemplateColumns:"90px 1fr 130px 80px 100px 100px 110px",gap:8,padding:"9px 20px",background:C.s2,borderBottom:"1px solid "+C.border}}>
        {["Day/Time","Client & Service","Staff","Dur","Amount","Payment","Status"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>{h}</div>)}
      </div>
      {shown.map((a,i)=>{
        const sv=D.services.find(s=>s.id===a.serviceId)||{};
        const st=D.staff.find(s=>s.id===a.staffId)||{};
        return <div key={a.id} style={{display:"grid",gridTemplateColumns:"90px 1fr 130px 80px 100px 100px 110px",gap:8,padding:"12px 20px",borderTop:i>0?"1px solid "+C.border:"none",background:a.status==="in-progress"?C.pBg:"transparent",alignItems:"center"}}>
          <div><div style={{fontSize:10,color:C.sec}}>{a.day}</div><div style={{fontSize:12,fontWeight:600,color:a.status==="in-progress"?C.p:C.text}}>{minToTime(a.start)}</div></div>
          <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{a.client}</div><div style={{fontSize:11,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{sv.name||"—"}</div></div>
          <div style={{display:"flex",gap:5,alignItems:"center"}}><div style={{width:6,height:6,borderRadius:"50%",background:st.color||C.p}}/><div style={{fontSize:11,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{st.name||"—"}</div></div>
          <div style={{fontSize:11,color:C.sec}}>{a.dur}m</div>
          <div style={{fontSize:13,fontWeight:700,color:C.text}}>R{Number(a.amount||0).toLocaleString()}</div>
          <div style={{fontSize:11,fontWeight:600,color:a.paid?C.g:C.a}}>{a.paid?"Paid":"Unpaid"}</div>
          <div style={{display:"flex",gap:6}}>
            <Tag label={a.status}/>
            {a.status==="confirmed"&&<button onClick={()=>ci(a.id)} style={{fontSize:9,padding:"3px 7px",borderRadius:5,background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,cursor:"pointer"}}>In</button>}
            {a.status==="in-progress"&&<button onClick={()=>cp(a.id)} style={{fontSize:9,padding:"3px 7px",borderRadius:5,background:C.pBg,border:"1px solid "+C.p+"30",color:C.p,cursor:"pointer"}}>Done</button>}
          </div>
        </div>;
      })}
    </Card>
  </div>;
}

/* ─── D.clients ────────────────────────────────────────────────────────────── */
function PageClients(){
  const D=useData();
  const [search,setSearch]=useState("");
  const [filter,setFilter]=useState("All");
  const [sel,setSel]=useState(null);
  const w=useW(); const mob=w<640;
  const rows=(D.clients||[]).filter(c=>{
    const m=c.name.toLowerCase().includes(search.toLowerCase())||
            (c.email||"").toLowerCase().includes(search.toLowerCase());
    if(filter==="VIP") return m&&(c.tags||[]).includes("VIP");
    if(filter==="At Risk") return m&&(c.status==="at-risk"||c.status==="inactive");
    if(filter==="New") return m&&(c.tags||[]).includes("New");
    return m;
  });
  const cols=[
    {key:"name",label:"Client",width:"1.6fr",primary:true,render:c=>
      <div style={{display:"flex",alignItems:"center",gap:10}}><Av i={c.av} size={30}/>
        <div><div style={{fontSize:12,fontWeight:700,color:C.text}}>{c.name}</div>
          <div style={{fontSize:10,color:C.sec}}>{c.email}</div></div></div>},
    {key:"tags",label:"Tags",width:"140px",sortable:false,render:c=>
      <div style={{display:"flex",gap:4}}>{(c.tags||[]).slice(0,2).map(t=><Tag key={t} label={t}/>)}</div>},
    {key:"visits",label:"Visits",width:"90px",align:"right"},
    {key:"avg",label:"Avg Spend",width:"110px",align:"right",render:c=>"R"+(c.avg||0).toLocaleString()},
    {key:"ltv",label:"Lifetime Value",width:"130px",align:"right",render:c=>
      <span style={{fontWeight:700,color:C.p}}>R{(c.ltv||0).toLocaleString()}</span>},
    {key:"last",label:"Last Visit",width:"110px",muted:true},
  ];
  const c=(D.clients||[]).find(x=>x.id===sel);
  return <div style={{position:"relative",minHeight:400}}>
    <Toolbar search={search} setSearch={setSearch} filters={["All","VIP","New","At Risk"]}
      active={filter} setActive={setFilter} action="Add Client" placeholder="Search clients…"/>
    <Card><DataTable columns={cols} rows={rows} mob={mob} onRowClick={x=>setSel(x.id)}
      selectedId={sel} emptyText="No clients yet"/></Card>
    <Drawer open={!!c} onClose={()=>setSel(null)} mob={mob}
      title={c?.name} subtitle={c?`Client since ${c.joined}`:""}>
      {c&&<ClientDetail c={c} D={D}/>}
    </Drawer>
  </div>;
}
function PagePayments(){
  const D=useData();
  const tot=D.transactions.reduce((a,t)=>a+(t.status!=="refunded"?t.amount:0),0);
  const fee=D.transactions.reduce((a,t)=>a+(t.status!=="refunded"?t.fee:0),0);
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:16}}>
      <KPI label="Revenue (7 days)" value={"R"+Math.round(tot)} sub="7 transactions" color={C.p} icon="ti-cash"/>
      <KPI label="Platform Fee" value={"R"+fee.toFixed(0)} sub="2.5% Growth plan" color={C.v} icon="ti-percentage"/>
      <KPI label="Your Net" value={"R"+Math.round(tot-fee)} sub="After platform fee" color={C.g} icon="ti-circle-check"/>
      <KPI label="Pending" value="R750" sub="1 awaiting" color={C.a} icon="ti-clock"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 220px",gap:14}}>
      <Card><CardHead title="Transactions" sub="Commission split shown per row"/>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead><tr style={{background:C.s2}}>{["ID","Date","Client","Amount","Platform Fee","Your Net","Method","Status"].map(h=><th key={h} style={{padding:"9px 14px",textAlign:"left",color:C.sec,fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:.4}}>{h}</th>)}</tr></thead>
          <tbody>{D.transactions.map(t=><tr key={t.id} style={{borderTop:"1px solid "+C.border}}>
            <td style={{padding:"10px 14px",color:C.mut,fontFamily:"monospace",fontSize:10}}>{t.id}</td>
            <td style={{padding:"10px 14px",color:C.sec,whiteSpace:"nowrap"}}>{t.date}</td>
            <td style={{padding:"10px 14px",color:C.text,fontWeight:600}}>{t.client}</td>
            <td style={{padding:"10px 14px",color:C.text,fontWeight:700}}>R{t.amount.toFixed(2)}</td>
            <td style={{padding:"10px 14px",color:C.r,fontWeight:600}}>-R{t.fee.toFixed(2)}</td>
            <td style={{padding:"10px 14px",color:C.g,fontWeight:700}}>R{t.net.toFixed(2)}</td>
            <td style={{padding:"10px 14px",color:C.sec}}>{t.method}</td>
            <td style={{padding:"10px 14px"}}><Tag label={t.status}/></td>
          </tr>)}</tbody>
        </table>
      </Card>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        <Card><CardHead title="Methods"/>
          <div style={{padding:"12px 16px"}}>
            <ResponsiveContainer width="100%" height={100}>
              <PieChart><Pie data={payMethods} cx="50%" cy="50%" innerRadius={26} outerRadius={42} dataKey="value" stroke="none">
                {payMethods.map((m,i)=><Cell key={i} fill={m.color}/>)}
              </Pie><Tooltip content={<CT/>}/></PieChart>
            </ResponsiveContainer>
            {payMethods.map(m=><div key={m.name} style={{display:"flex",justifyContent:"space-between",fontSize:11,padding:"4px 0",borderTop:"1px solid "+C.border}}><span style={{color:C.sec}}>{m.name}</span><span style={{color:m.color,fontWeight:700}}>{m.value}%</span></div>)}
          </div>
        </Card>
        <div style={{background:C.pBg,border:"1px solid "+C.border,borderLeft:"3px solid "+C.p,borderRadius:10,padding:16}}>
          <div style={{fontSize:10,fontWeight:700,color:C.p,marginBottom:10,textTransform:"uppercase",letterSpacing:.5}}>Split Example</div>
          {[["Client pays","R950.00",C.text],["Platform (2.5%)","-R23.75",C.r],["─────","",""],["You receive","R926.25",C.g]].map((it,i)=>it[0]==="─────"?<div key={i} style={{height:1,background:C.border,margin:"6px 0"}}/>:
            <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{color:C.sec}}>{it[0]}</span><span style={{color:it[2],fontWeight:700}}>{it[1]}</span></div>
          )}
        </div>
      </div>
    </div>
  </div>;
}

/* ─── INVOICES ───────────────────────────────────────────────────────────── */
function PageInvoices(){
  const D=useData();
  const [invoices,setInvoices]=useState(D.invoices);
  const [filter,setFilter]=useState("all");
  const [sel,setSel]=useState(null);
  const [showCreate,setShowCreate]=useState(false);

  if(showCreate) return <ModalCreateInvoice onClose={()=>setShowCreate(false)} onCreate={inv=>{setInvoices(p=>[inv,...p]);setShowCreate(false);}}/>;
  if(sel){const sinv=invoices.find(i=>i.id===sel);if(sinv) return <InvoiceDetail inv={sinv} onBack={()=>setSel(null)} onMarkPaid={()=>{setInvoices(p=>p.map(i=>i.id===sel?{...i,status:"paid"}:i));setSel(null);}} onSend={()=>setInvoices(p=>p.map(i=>i.id===sel?{...i,status:"sent"}:i))} onAddPayment={async pay=>{
      const inv=invoices.find(i=>i.id===sel);
      setInvoices(p=>p.map(i=>{if(i.id!==sel)return i;
        const list=[...(i.payments||[]),pay];
        const done=list.reduce((s,x)=>s+Number(x.amount),0)>=calcInv(i).total-0.005;
        return {...i,payments:list,status:done?"paid":i.status==="draft"?"sent":i.status};}));
      if(D.addInvoicePayment&&inv?._uuid){
        try{ await D.addInvoicePayment(inv._uuid,pay); D.reload&&D.reload(); }
        catch(e){ console.error("Could not save payment:",e.message); }
      }
    }}/>;}

  const shown=filter==="all"?invoices:invoices.filter(i=>i.status===filter);
  const totI=invoices.reduce((a,i)=>a+calcInv(i).total,0);
  const totP=invoices.filter(i=>i.status==="paid").reduce((a,i)=>a+calcInv(i).total,0);
  const totO=invoices.filter(i=>i.status==="sent").reduce((a,i)=>a+calcInv(i).total,0);
  const totOD=invoices.filter(i=>i.status==="overdue").reduce((a,i)=>a+calcInv(i).total,0);
  const sc={paid:[C.gBg,"#276749"],sent:[C.pBg,C.p],draft:[C.s3,C.sec],overdue:[C.rBg,C.r]};
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:16}}>
      <KPI label="Total Invoiced" value={"R"+Math.round(totI).toLocaleString()} sub={invoices.length+" invoices"} color={C.p} icon="ti-file-invoice"/>
      <KPI label="Paid" value={"R"+Math.round(totP).toLocaleString()} color={C.g} icon="ti-circle-check"/>
      <KPI label="Outstanding" value={"R"+Math.round(totO).toLocaleString()} color={C.a} icon="ti-clock"/>
      <KPI label="Overdue" value={"R"+Math.round(totOD).toLocaleString()} color={C.r} icon="ti-alert-circle"/>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,gap:10}}>
      <div style={{display:"flex",gap:6}}>
        {[["all","All ("+invoices.length+")"],["draft","Draft"],["sent","Sent"],["paid","Paid"],["overdue","Overdue"]].map(it=>
          <button key={it[0]} onClick={()=>setFilter(it[0])} style={{padding:"6px 14px",borderRadius:6,border:"1px solid "+(filter===it[0]?C.p:C.border),background:filter===it[0]?C.pBg:C.s1,color:filter===it[0]?C.p:C.sec,fontSize:12,fontWeight:filter===it[0]?600:400,cursor:"pointer",boxShadow:C.sh}}>{it[1]}</button>
        )}
      </div>
      <button onClick={()=>setShowCreate(true)} style={{display:"flex",alignItems:"center",gap:6,padding:"9px 18px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
        <Ic n="ti-plus" size={14} style={{color:"#fff"}}/>New Invoice
      </button>
    </div>
    <Card>
      {shown.length===0&&<div style={{padding:"32px",textAlign:"center",color:C.sec,fontSize:13}}>No invoices in this filter.</div>}
      {shown.map((inv,i)=>{
        const c=calcInv(inv);const s=sc[inv.status]||[C.s3,C.sec];
        return <div key={inv.id} onClick={()=>setSel(inv.id)} style={{display:"flex",gap:14,alignItems:"center",padding:"13px 20px",borderTop:i>0?"1px solid "+C.border:"none",cursor:"pointer"}}>
          <Av i={inv.av} size={36}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:2}}>
              <div style={{fontSize:13,fontWeight:700,color:C.text}}>{inv.client}</div>
              <div style={{fontSize:10,color:C.mut,fontFamily:"monospace"}}>{inv.id}</div>
            </div>
            <div style={{fontSize:11,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{inv.items.map(it=>it.desc).join(", ")}</div>
            <div style={{fontSize:10,color:C.mut,marginTop:2}}>Issued {inv.date} · Due {inv.due}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:15,fontWeight:800,color:C.text}}>R{Number(c.total||0).toLocaleString()}</div>
            <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20,background:s[0],color:s[1]}}>{inv.status}</span>
          </div>
          <Ic n="ti-chevron-right" size={14} style={{color:C.mut}}/>
        </div>;
      })}
    </Card>
  </div>;
}
function InvoiceDetail({inv,onBack,onMarkPaid,onSend,onAddPayment}){
  const c=calcInv(inv);
  const pays=invPayments(inv);
  const paid=invPaid(inv);
  const bal=Math.round((c.total-paid)*100)/100;
  const settled=bal<=0.005;
  const sc={paid:[C.gBg,"#276749"],sent:[C.pBg,C.p],draft:[C.s3,C.sec],overdue:[C.rBg,C.r]};
  const st=sc[settled?"paid":inv.status]||[C.s3,C.sec];
  const [adding,setAdding]=useState(false);
  const [pf,setPf]=useState({amount:"",method:"Card",date:new Date().toISOString().slice(0,10),ref:""});
  const up=(k,v)=>setPf(x=>({...x,[k]:v}));
  function addPayment(){
    const amt=Number(pf.amount);
    if(!amt||amt<=0) return;
    onAddPayment&&onAddPayment({id:Date.now(),date:pf.date,amount:amt,method:pf.method,ref:pf.ref});
    setPf({amount:"",method:"Card",date:new Date().toISOString().slice(0,10),ref:""});
    setAdding(false);
  }
  const inp={padding:"9px 11px",borderRadius:7,border:"1px solid "+C.border,fontSize:13,
    outline:"none",boxSizing:"border-box",width:"100%",fontFamily:"inherit"};

  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
      marginBottom:16,flexWrap:"wrap",gap:10}}>
      <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:6,background:"none",
        border:"none",color:C.p,fontSize:13,fontWeight:600,cursor:"pointer",padding:0}}>
        <Ic n="ti-arrow-left" size={16} style={{color:C.p}}/>All Invoices</button>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {!settled&&<button onClick={()=>setAdding(a=>!a)} style={{display:"flex",alignItems:"center",
          gap:5,padding:"8px 14px",borderRadius:7,background:C.p,border:"none",color:"#fff",
          fontSize:12,fontWeight:700,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
          <Ic n="ti-plus" size={13} style={{color:"#fff"}}/>Record Payment</button>}
        {inv.status==="draft"&&<button onClick={onSend} style={{display:"flex",alignItems:"center",
          gap:5,padding:"8px 14px",borderRadius:7,background:C.pBg,border:"1px solid "+C.p+"35",
          color:C.p,fontSize:12,fontWeight:600,cursor:"pointer"}}>
          <Ic n="ti-send" size={13} style={{color:C.p}}/>Send</button>}
        <button style={{display:"flex",alignItems:"center",gap:5,padding:"8px 14px",borderRadius:7,
          background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer"}}>
          <Ic n="ti-download" size={13} style={{color:C.sec}}/>PDF</button>
      </div>
    </div>

    {adding&&<Card style={{marginBottom:14,padding:"16px 18px",maxWidth:760,margin:"0 auto 14px"}}>
      <div style={{fontSize:13,fontWeight:800,color:C.text,marginBottom:12}}>Record a payment</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1.2fr",gap:10,marginBottom:12}}>
        <div><div style={{fontSize:11,color:C.sec,marginBottom:4}}>Amount (R)</div>
          <input autoFocus type="number" value={pf.amount} onChange={e=>up("amount",e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&addPayment()} placeholder={bal.toFixed(2)} style={inp}/></div>
        <div><div style={{fontSize:11,color:C.sec,marginBottom:4}}>Date</div>
          <input type="date" value={pf.date} onChange={e=>up("date",e.target.value)} style={inp}/></div>
        <div><div style={{fontSize:11,color:C.sec,marginBottom:4}}>Method</div>
          <select value={pf.method} onChange={e=>up("method",e.target.value)} style={inp}>
            {["Card","EFT","Cash","PayLink","Petty Cash"].map(m=><option key={m}>{m}</option>)}</select></div>
        <div><div style={{fontSize:11,color:C.sec,marginBottom:4}}>Reference</div>
          <input value={pf.ref} onChange={e=>up("ref",e.target.value)} placeholder="Deposit, TXN no…" style={inp}/></div>
      </div>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>up("amount",String(bal))} style={{padding:"8px 14px",borderRadius:7,
          background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer"}}>
          Pay full balance (R{bal.toFixed(2)})</button>
        <button onClick={addPayment} style={{padding:"8px 18px",borderRadius:7,background:C.p,
          border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>Add Payment</button>
        <button onClick={()=>setAdding(false)} style={{padding:"8px 14px",borderRadius:7,
          background:"#fff",border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer"}}>Cancel</button>
      </div>
    </Card>}

    <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:36,
      maxWidth:760,margin:"0 auto",boxShadow:C.shM}}>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",
        marginBottom:28,flexWrap:"wrap",gap:16}}>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
            <div style={{width:34,height:34,borderRadius:8,
              background:"linear-gradient(135deg,#ec4899,#f472b6)",display:"flex",
              alignItems:"center",justifyContent:"center"}}>
              <span style={{color:"#fff",fontWeight:900,fontSize:17}}>F</span></div>
            <div style={{fontSize:17,fontWeight:800,color:C.text}}>FlowDesk</div>
          </div>
          <div style={{fontSize:11,color:C.sec,lineHeight:1.7}}>
            Glow Beauty Studio<br/>123 Sandton Drive · info@glowbeauty.co.za<br/>VAT No: 4230187654</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:28,fontWeight:900,color:C.text,letterSpacing:-1}}>INVOICE</div>
          <div style={{fontSize:14,color:C.p,fontWeight:800,marginTop:4}}>{inv.id}</div>
          <div style={{marginTop:8,display:"inline-block",padding:"3px 12px",borderRadius:20,
            background:st[0],color:st[1],fontSize:11,fontWeight:700,textTransform:"uppercase"}}>
            {settled?"paid":inv.status}</div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:24,
        paddingBottom:20,borderBottom:"1px solid "+C.border}}>
        <div>
          <div style={{fontSize:10,color:C.sec,fontWeight:700,letterSpacing:.8,marginBottom:6,
            textTransform:"uppercase"}}>Bill To</div>
          <div style={{fontSize:13,fontWeight:700,color:C.text}}>{inv.client}</div>
          <div style={{fontSize:11,color:C.sec,lineHeight:1.6}}>{inv.email}<br/>{inv.address}</div>
        </div>
        <div style={{textAlign:"right"}}>
          {[["Issue Date",inv.date],["Due Date",inv.due]].map(x=>
            <div key={x[0]} style={{display:"flex",justifyContent:"flex-end",gap:14,fontSize:12,marginBottom:4}}>
              <span style={{color:C.sec}}>{x[0]}</span>
              <span style={{color:C.text,fontWeight:600}}>{x[1]}</span></div>)}
        </div>
      </div>

      <table style={{width:"100%",borderCollapse:"collapse",marginBottom:20}}>
        <thead><tr style={{background:C.s2}}>
          {["Description","Qty","Rate","Amount"].map(h=>
            <th key={h} style={{padding:"9px 12px",textAlign:h==="Description"?"left":"right",
              fontSize:10,color:C.sec,fontWeight:700,textTransform:"uppercase",letterSpacing:.5}}>{h}</th>)}
        </tr></thead>
        <tbody>{inv.items.map((it,i)=>
          <tr key={i} style={{borderBottom:"1px solid "+C.border}}>
            <td style={{padding:"11px 12px",fontSize:12,color:C.text}}>{it.desc}</td>
            <td style={{padding:"11px 12px",fontSize:12,color:C.sec,textAlign:"right"}}>{it.qty||1}</td>
            <td style={{padding:"11px 12px",fontSize:12,color:C.sec,textAlign:"right"}}>R{it.rate}</td>
            <td style={{padding:"11px 12px",fontSize:13,color:C.text,fontWeight:700,textAlign:"right"}}>
              R{((it.qty||1)*it.rate).toFixed(2)}</td>
          </tr>)}</tbody>
      </table>

      <div style={{display:"flex",justifyContent:"flex-end",marginBottom:pays.length?26:0}}>
        <div style={{minWidth:260}}>
          {[["Subtotal","R"+c.subtotal.toFixed(2)],["VAT ("+inv.taxPct+"%)","R"+c.tax.toFixed(2)]].map(x=>
            <div key={x[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,
              padding:"5px 0",borderBottom:"1px solid "+C.border}}>
              <span style={{color:C.sec}}>{x[0]}</span>
              <span style={{color:C.text,fontWeight:600}}>{x[1]}</span></div>)}
          <div style={{display:"flex",justifyContent:"space-between",padding:"9px 0",
            borderBottom:"1px solid "+C.border,fontSize:14}}>
            <span style={{color:C.text,fontWeight:700}}>Invoice Total</span>
            <span style={{color:C.text,fontWeight:800}}>R{c.total.toFixed(2)}</span></div>
        </div>
      </div>

      {/* ── Wave-style payment statement ── */}
      {pays.length>0&&<div style={{marginBottom:22}}>
        <div style={{fontSize:10,color:C.sec,fontWeight:700,letterSpacing:.8,marginBottom:8,
          textTransform:"uppercase"}}>Payments Received</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:C.gBg}}>
            {["Date","Method","Reference","Amount","Balance"].map(h=>
              <th key={h} style={{padding:"7px 12px",fontSize:9,color:"#276749",fontWeight:700,
                textTransform:"uppercase",letterSpacing:.4,
                textAlign:["Amount","Balance"].includes(h)?"right":"left"}}>{h}</th>)}
          </tr></thead>
          <tbody>{(()=>{let run=c.total;return pays.map((p,i)=>{run=Math.round((run-Number(p.amount))*100)/100;
            return <tr key={p.id||i} style={{borderBottom:"1px solid "+C.border}}>
              <td style={{padding:"9px 12px",fontSize:12,color:C.sec}}>{p.date}</td>
              <td style={{padding:"9px 12px",fontSize:12,color:C.text}}>{p.method}</td>
              <td style={{padding:"9px 12px",fontSize:11,color:C.mut,fontFamily:"monospace"}}>{p.ref||"—"}</td>
              <td style={{padding:"9px 12px",fontSize:13,color:C.g,fontWeight:700,textAlign:"right"}}>
                −R{Number(p.amount).toFixed(2)}</td>
              <td style={{padding:"9px 12px",fontSize:12,color:run<=0.005?C.g:C.text,
                fontWeight:600,textAlign:"right"}}>R{Math.max(run,0).toFixed(2)}</td>
            </tr>;});})()}</tbody>
        </table>
      </div>}

      <div style={{display:"flex",justifyContent:"flex-end"}}>
        <div style={{minWidth:260}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"5px 0"}}>
            <span style={{color:C.sec}}>Total paid</span>
            <span style={{color:C.g,fontWeight:700}}>R{paid.toFixed(2)}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
            padding:"12px 14px",marginTop:6,borderRadius:9,
            background:settled?C.gBg:C.aBg,border:"1px solid "+(settled?C.g:C.a)+"35"}}>
            <span style={{fontSize:13,fontWeight:800,color:C.text}}>
              {settled?"Paid in Full":"Balance Due"}</span>
            <span style={{fontSize:18,fontWeight:900,color:settled?C.g:C.a}}>
              {settled?"R0.00":"R"+bal.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  </div>;
}
function ModalCreateInvoice({onClose,onCreate}){
  const nid="INV-00"+(42+Math.floor(Math.random()*8));
  const [cl,setCl]=useState(INVOICE_CLIENTS[0].name),[date,setDate]=useState("2026-05-09"),[due,setDue]=useState("2026-05-23");
  const [items,setItems]=useState([{desc:"",qty:1,rate:""}]),[taxPct,setTax]=useState(15),[notes,setNotes]=useState(""),[step,setStep]=useState(1);
  const cObj=INVOICE_CLIENTS.find(c=>c.name===cl)||INVOICE_CLIENTS[0];
  const sub=items.reduce((a,it)=>a+(parseFloat(it.rate)||0)*(parseInt(it.qty)||1),0);
  const tax=Math.round(sub*taxPct/100*100)/100;
  const total=Math.round((sub+tax)*100)/100;
  function addLine(){setItems(p=>[...p,{desc:"",qty:1,rate:""}]);}
  function rm(i){setItems(p=>p.filter((_,j)=>j!==i));}
  function ul(i,k,v){setItems(p=>p.map((it,j)=>j===i?{...it,[k]:v}:it));}
  function create(){onCreate({id:nid,client:cl,av:cObj.av,email:cObj.email,address:cObj.address,date,due,items:items.map(it=>({desc:it.desc,qty:parseInt(it.qty)||1,rate:parseFloat(it.rate)||0})),taxPct,notes,status:"draft"});}
  return <div style={{minHeight:"100vh",background:C.bg,padding:40,boxSizing:"border-box"}}>
    <div style={{maxWidth:560,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div><div style={{fontSize:16,fontWeight:800,color:C.text}}>New Invoice</div><div style={{fontSize:11,color:C.sec}}>Step {step} of 3 · {nid}</div></div>
        <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer"}}><Ic n="ti-x" size={18} style={{color:C.sec}}/></button>
      </div>
      <div style={{display:"flex",gap:4,marginBottom:20}}>{[1,2,3].map(s=><div key={s} style={{flex:1,height:3,borderRadius:4,background:step>=s?C.p:C.border}}/>)}</div>
      <Card style={{padding:24,marginBottom:14}}>
        {step===1&&<div>
          <div style={{fontSize:11,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.5,marginBottom:14}}>Client and Dates</div>
          <div style={{marginBottom:12}}><div style={{fontSize:12,color:C.sec,marginBottom:5}}>Client</div><select value={cl} onChange={e=>setCl(e.target.value)} style={{...inp,fontSize:13}}>{INVOICE_CLIENTS.map(c=><option key={c.name} value={c.name}>{c.name}</option>)}</select></div>
          <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:8,padding:"9px 12px",marginBottom:14,fontSize:12,color:C.sec}}><div style={{fontWeight:600,color:C.text,marginBottom:1}}>{cObj.email}</div><div>{cObj.address}</div></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div><div style={{fontSize:12,color:C.sec,marginBottom:5}}>Issue Date</div><input type="date" value={date} onChange={e=>setDate(e.target.value)} style={inp}/></div>
            <div><div style={{fontSize:12,color:C.sec,marginBottom:5}}>Due Date</div><input type="date" value={due} onChange={e=>setDue(e.target.value)} style={inp}/></div>
          </div>
        </div>}
        {step===2&&<div>
          <div style={{fontSize:11,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.5,marginBottom:14}}>Line Items</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 50px 90px 32px",gap:6,marginBottom:6}}>{["Description","Qty","Rate (R)",""].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>{h}</div>)}</div>
          {items.map((it,i)=><div key={i} style={{display:"grid",gridTemplateColumns:"1fr 50px 90px 32px",gap:6,marginBottom:6,alignItems:"center"}}>
            <input value={it.desc} onChange={e=>ul(i,"desc",e.target.value)} placeholder="Service description" style={inp}/>
            <input type="number" value={it.qty} min={1} onChange={e=>ul(i,"qty",e.target.value)} style={{...inp,textAlign:"center"}}/>
            <input type="number" value={it.rate} onChange={e=>ul(i,"rate",e.target.value)} placeholder="0.00" style={{...inp,textAlign:"right"}}/>
            <button onClick={()=>rm(i)} style={{width:28,height:28,borderRadius:6,border:"1px solid "+C.border,background:C.rBg,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Ic n="ti-x" size={11} style={{color:C.r}}/></button>
          </div>)}
          <button onClick={addLine} style={{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:7,background:C.pBg,border:"1px solid "+C.p+"40",color:C.p,fontSize:12,fontWeight:600,cursor:"pointer",marginBottom:14}}><Ic n="ti-plus" size={13} style={{color:C.p}}/>Add Line</button>
          <div style={{marginBottom:12}}><div style={{fontSize:12,color:C.sec,marginBottom:5}}>Notes</div><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Payment terms, references..." style={{...inp,resize:"vertical",minHeight:60}}/></div>
          <div style={{background:C.pBg,border:"1px solid "+C.p+"40",borderRadius:9,padding:"12px 16px"}}>
            {[["Subtotal","R"+sub.toFixed(2)],["VAT ("+taxPct+"%)","R"+tax.toFixed(2)]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{color:C.sec}}>{it[0]}</span><span style={{fontWeight:600}}>{it[1]}</span></div>)}
            <div style={{height:1,background:C.border,margin:"6px 0"}}/>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:14}}><span style={{color:C.p,fontWeight:700}}>Total</span><span style={{color:C.p,fontWeight:900}}>R{total.toFixed(2)}</span></div>
          </div>
        </div>}
        {step===3&&<div>
          <div style={{fontSize:11,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.5,marginBottom:14}}>Preview & Confirm</div>
          <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:10,padding:"14px 16px",marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><div><div style={{fontSize:14,fontWeight:800,color:C.text}}>{cl}</div><div style={{fontSize:11,color:C.sec}}>{cObj.email}</div></div><div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:800,color:C.p}}>{nid}</div><div style={{fontSize:11,color:C.sec}}>Due {due}</div></div></div>
            {items.filter(it=>it.desc&&it.rate).map((it,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"5px 0",borderTop:"1px solid "+C.border}}><span>{it.desc}</span><span style={{fontWeight:600}}>R{((it.qty||1)*it.rate).toFixed(2)}</span></div>)}
            <div style={{display:"flex",justifyContent:"space-between",fontSize:14,paddingTop:10,borderTop:"1px solid "+C.border,marginTop:4}}><span style={{color:C.p,fontWeight:700}}>Total</span><span style={{color:C.p,fontWeight:900}}>R{total.toFixed(2)}</span></div>
          </div>
          <div style={{background:C.gBg,border:"1px solid "+C.g+"30",borderRadius:8,padding:"10px 12px",fontSize:12,color:C.g,display:"flex",gap:8,alignItems:"center"}}><Ic n="ti-check" size={13} style={{color:C.g}}/>Invoice saved as Draft — then send to client.</div>
        </div>}
      </Card>
      <div style={{display:"flex",gap:10}}>
        {step>1&&<button onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:"11px",borderRadius:8,background:C.s1,border:"1px solid "+C.border,color:C.sec,fontSize:13,cursor:"pointer"}}>Back</button>}
        <button onClick={step<3?()=>setStep(s=>s+1):create} style={{flex:2,display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"11px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
          {step<3?"Continue":<><Ic n="ti-file-invoice" size={14} style={{color:"#fff"}}/>Create Invoice</>}
        </button>
      </div>
    </div>
  </div>;
}

/* ─── ACCOUNTING ─────────────────────────────────────────────────────────── */
const ACC_TABS=[{id:"overview",label:"Overview"},{id:"accounts",label:"Accounts"},{id:"journal",label:"Journal"},{id:"reconcile",label:"Reconciliation"},{id:"pl",label:"Income Statement"},{id:"bs",label:"Balance Sheet"},{id:"trial",label:"Trial Balance"},{id:"statement",label:"Client Statement"},{id:"vat",label:"VAT Report"}];

function AccOverview(){
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:16}}>
      <KPI label="Revenue (May)" value="R96,720" delta="+21.2%" color={C.p} icon="ti-trending-up"/>
      <KPI label="Expenses" value="R81,600" delta="+22.7%" color={C.r} icon="ti-trending-down"/>
      <KPI label="Net Profit" value="R15,120" delta="+13.7%" color={C.g} icon="ti-coins"/>
      <KPI label="Cash Balance" value="R49,100" sub="FNB + Petty Cash" color={C.a} icon="ti-cash"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 290px",gap:14,marginBottom:14}}>
      <Card><CardHead title="Revenue vs Expenses" sub="5-month trend"/>
        <div style={{padding:"12px 20px 8px"}}><ResponsiveContainer width="100%" height={190}>
          <BarChart data={plData} margin={{top:4,right:4,bottom:0,left:-20}}>
            <XAxis dataKey="m" tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>"R"+Math.round(v/1000)+"k"}/>
            <Tooltip content={<CT/>}/>
            <Bar dataKey="rev" name="Revenue" fill={C.p} radius={[4,4,0,0]}/>
            <Bar dataKey="exp" name="Expenses" fill={C.r+"80"} radius={[4,4,0,0]}/>
          </BarChart>
        </ResponsiveContainer></div>
      </Card>
      <Card><CardHead title="Key Ratios"/>
        {[["Gross Margin","15.6%",C.g],["Current Ratio","4.4:1",C.p],["Debt/Equity","0.66:1",C.a],["DSO","4.7 days",C.v],["VAT Payable","R4,200",C.r]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"10px 20px",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{color:it[2],fontWeight:700}}>{it[1]}</span></div>)}
      </Card>
    </div>
    <Card><CardHead title="Expense Breakdown" sub="May 2026"/>
      {[["Salaries & Wages",48000,"#5a67d8"],["Rent",18000,"#0694a2"],["Supplies",8600,"#2f855a"],["Marketing",3400,"#b7791f"],["Utilities",2100,"#c53030"]].map((it,i,arr)=><div key={it[0]} style={{padding:"11px 20px",borderBottom:i<arr.length-1?"1px solid "+C.border:"none"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}><span style={{fontSize:12,color:C.text}}>{it[0]}</span><span style={{fontSize:12,fontWeight:700,color:it[2]}}>R{it[1].toLocaleString()}</span></div>
        <div style={{height:4,background:C.s2,borderRadius:2}}><div style={{height:"100%",width:Math.round(it[1]/81600*100)+"%",background:it[2],borderRadius:2}}/></div>
      </div>)}
    </Card>
  </div>;
}
function AccAccounts(){
  const D=useData();
  const [filt,setFilt]=useState("All");
  const types=["All","Asset","Liability","Equity","Revenue","Expense"];
  const shown=filt==="All"?D.accounts:D.accounts.filter(a=>a.type===filt);
  const cats=[...new Set(shown.map(a=>a.cat))];
  const tc={Asset:C.p,Liability:C.r,Equity:C.v,Revenue:C.g,Expense:C.a};
  return <div>
    <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
      {types.map(t=><button key={t} onClick={()=>setFilt(t)} style={{padding:"6px 14px",borderRadius:6,border:"1px solid "+(filt===t?C.p:C.border),background:filt===t?C.pBg:C.s1,color:filt===t?C.p:C.sec,fontSize:12,fontWeight:filt===t?600:400,cursor:"pointer",boxShadow:C.sh}}>{t}</button>)}
    </div>
    {cats.map(cat=>{
      const accs=shown.filter(a=>a.cat===cat);
      const catTotal=accs.reduce((s,a)=>s+(a.dr-a.cr),0);
      return <Card key={cat} style={{marginBottom:12}}>
        <div style={{padding:"9px 20px",background:C.s2,borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between"}}>
          <div style={{fontSize:10,fontWeight:700,color:C.text,textTransform:"uppercase",letterSpacing:.5}}>{cat}</div>
          <div style={{fontSize:12,fontWeight:700,color:catTotal>=0?C.p:C.r}}>R{Math.abs(catTotal).toLocaleString()}</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"80px 1fr 120px 120px 80px",gap:8,padding:"7px 20px",background:C.s2,borderBottom:"1px solid "+C.border}}>
          {["Acct #","Name","Dr","Cr","Type"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>{h}</div>)}
        </div>
        {accs.map((a,i)=><div key={a.id} style={{display:"grid",gridTemplateColumns:"80px 1fr 120px 120px 80px",gap:8,padding:"10px 20px",borderTop:i>0?"1px solid "+C.border:"none",alignItems:"center"}}>
          <div style={{fontSize:10,color:C.mut,fontFamily:"monospace"}}>{a.id}</div>
          <div style={{fontSize:12,color:C.text}}>{a.name}</div>
          <div style={{fontSize:12,color:a.dr>0?C.text:C.mut,fontWeight:a.dr>0?600:400,textAlign:"right"}}>{a.dr>0?"R"+Number(a.dr||0).toLocaleString():"—"}</div>
          <div style={{fontSize:12,color:a.cr>0?C.text:C.mut,fontWeight:a.cr>0?600:400,textAlign:"right"}}>{a.cr>0?"R"+Number(a.cr||0).toLocaleString():"—"}</div>
          <div style={{textAlign:"right"}}><span style={{fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:8,background:(tc[a.type]||C.sec)+"15",color:tc[a.type]||C.sec}}>{a.type}</span></div>
        </div>)}
        <div style={{display:"grid",gridTemplateColumns:"80px 1fr 120px 120px 80px",gap:8,padding:"9px 20px",background:C.s2,borderTop:"1px solid "+C.border}}>
          <div/><div style={{fontSize:11,fontWeight:700,color:C.sec}}>SUBTOTAL</div>
          <div style={{fontSize:12,fontWeight:700,color:C.text,textAlign:"right"}}>R{accs.reduce((s,a)=>s+a.dr,0).toLocaleString()}</div>
          <div style={{fontSize:12,fontWeight:700,color:C.text,textAlign:"right"}}>R{accs.reduce((s,a)=>s+a.cr,0).toLocaleString()}</div>
          <div/>
        </div>
      </Card>;
    })}
  </div>;
}
function AccJournal(){
  const D=useData();
  const [rows,setRows]=useState(D.journal);
  useEffect(()=>{setRows(D.journal)},[D.journal]);
  const [search,setSearch]=useState("");
  const accName=id=>{const a=(D.accounts||[]).find(x=>x.id===id);
    return (a&&a.name)||id||"—";};
  const dAcc=e=>e.da??e.dr, cAcc=e=>e.ca??e.cr;
  const shown=rows.filter(e=>
    (e.desc||"").toLowerCase().includes(search.toLowerCase())||
    (e.ref||"").toLowerCase().includes(search.toLowerCase()));
  const edit=(row,key,val)=>setRows(rs=>rs.map(r=>r.id===row.id?{...r,[key]:val}:r));
  const cols=[
    {key:"id",label:"Entry #",width:"90px",render:e=><span style={{fontFamily:"monospace",fontSize:10,color:C.p,fontWeight:600}}>{e.id}</span>},
    {key:"date",label:"Date",width:"90px",muted:true},
    {key:"desc",label:"Description",width:"1.8fr",primary:true,editable:true},
    {key:"da",label:"Debit",width:"1fr",render:e=><span style={{fontSize:11}}>
      <span style={{fontSize:8,color:C.sec}}>Dr {dAcc(e)} </span>{String(accName(dAcc(e))).split("—")[0].trim()}</span>},
    {key:"ca",label:"Credit",width:"1fr",render:e=><span style={{fontSize:11}}>
      <span style={{fontSize:8,color:C.sec}}>Cr {cAcc(e)} </span>{String(accName(cAcc(e))).split("—")[0].trim()}</span>},
    {key:"ref",label:"Ref",width:"90px",muted:true,editable:true},
    {key:"amount",label:"Amount",width:"110px",align:"right",editable:true,type:"number",prefix:"R"},
  ];
  return <div>
    <Toolbar search={search} setSearch={setSearch} action="New Entry" placeholder="Search entries or references…"/>
    <Card>
      <DataTable columns={cols} rows={shown} onEdit={edit} emptyText="No journal entries yet"/>
      <div style={{padding:"10px 18px",background:C.s2,borderTop:"1px solid "+C.border,
        display:"flex",justifyContent:"space-between"}}>
        <span style={{fontSize:11,color:C.sec}}>{shown.length} entries</span>
        <span style={{fontSize:12,fontWeight:700,color:C.p}}>
          Total: R{shown.reduce((s,e)=>s+Number(e.amount||0),0).toLocaleString()}</span>
      </div>
    </Card>
    <div style={{fontSize:11,color:C.mut,marginTop:8}}>Tip: click a description, reference or amount to edit it.</div>
  </div>;
}
function AccReconcile(){
  const D=useData();
  const [bank,setBank]=useState(D.bankLines.map(b=>({...b})));
  const [book,setBook]=useState(D.bookLedger.map(b=>({...b})));
  const [selB,setSelB]=useState(null),[selL,setSelL]=useState(null),[pairs,setPairs]=useState([]);
  function tryMatch(){
    if(!selB||!selL) return;
    const bi=bank.find(b=>b.id===selB),li=book.find(b=>b.id===selL);
    if(!bi||!li||Math.abs(bi.amount-li.amount)>0.01) return;
    setBank(p=>p.map(b=>b.id===selB?{...b,matched:true}:b));
    setBook(p=>p.map(b=>b.id===selL?{...b,matched:true}:b));
    setPairs(p=>[...p,{bank:selB,book:selL,amount:bi.amount}]);
    setSelB(null);setSelL(null);
  }
  function autoMatch(){
    const np=[...pairs],nb=[...bank.map(b=>({...b}))],nl=[...book.map(b=>({...b}))];
    bank.forEach(bi=>{if(bi.matched) return;const li=nl.find(l=>!l.matched&&Math.abs(l.amount-bi.amount)<.01&&l.type===bi.type);if(li){nb.find(b=>b.id===bi.id).matched=true;nl.find(b=>b.id===li.id).matched=true;np.push({bank:bi.id,book:li.id,amount:bi.amount});}});
    setBank(nb);setBook(nl);setPairs(np);
  }
  const adjBank=48720,adjBook=47900+350;
  const diff=adjBank-adjBook;
  const recon=Math.abs(diff)<1&&pairs.length>=6;
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:14}}>
      <KPI label="Bank Statement" value="R48,720" sub="FNB as at 9 May 2026" color={C.p} icon="ti-building-bank"/>
      <KPI label="Book Balance" value="R47,900" sub="General ledger cash" color={C.v} icon="ti-notebook"/>
      <KPI label="Status" value={recon?"Reconciled":pairs.length+"/6 matched"} sub={recon?"Difference: R0.00":"Click items to match"} color={recon?C.g:C.a} icon={recon?"ti-circle-check":"ti-scale"}/>
    </div>
    {selB&&selL&&(()=>{const bi=bank.find(b=>b.id===selB),li=book.find(b=>b.id===selL);const ok=Math.abs(bi.amount-li.amount)<.01;return <div style={{background:ok?C.gBg:C.rBg,border:"1px solid "+(ok?C.g:C.r)+"40",borderRadius:9,padding:"11px 16px",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div style={{fontSize:12,color:ok?C.g:C.r,fontWeight:600}}>{ok?"Amounts match — confirm to reconcile":"Amounts don't match (R"+bi.amount+" vs R"+li.amount+")"}</div>
      {ok&&<button onClick={tryMatch} style={{padding:"7px 16px",borderRadius:7,background:C.g,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>Confirm Match</button>}
    </div>;})()} 
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:12}}>
      {[{title:"Bank Statement — FNB May 2026",items:bank,sel:selB,setSel:setSelB},{title:"Ledger — Cash Account",items:book,sel:selL,setSel:setSelL}].map(col=><Card key={col.title}>
        <CardHead title={col.title}/>
        {col.items.map(it=><div key={it.id} onClick={()=>!it.matched&&col.setSel(col.sel===it.id?null:it.id)} style={{display:"grid",gridTemplateColumns:"70px 1fr 90px",gap:8,padding:"10px 16px",borderBottom:"1px solid "+C.border,cursor:it.matched?"default":"pointer",background:it.matched?C.gBg:col.sel===it.id?C.pDim:"transparent",opacity:it.matched?.7:1,alignItems:"center"}}>
          <div style={{fontSize:10,color:C.sec}}>{it.date.slice(5)}</div>
          <div><div style={{fontSize:11,fontWeight:500,color:it.matched?C.g:C.text}}>{it.desc}</div>{it.matched&&<div style={{fontSize:9,color:C.g,marginTop:1,display:"flex",alignItems:"center",gap:2}}><Ic n="ti-check" size={9} style={{color:C.g}}/>Matched</div>}</div>
          <div style={{fontSize:11,fontWeight:700,color:it.type==="CR"?C.g:C.r,textAlign:"right"}}>{it.type==="CR"?"+":"-"}R{Number(it.amount||0).toLocaleString()}</div>
        </div>)}
      </Card>)}
    </div>
    <div style={{display:"flex",gap:10,marginBottom:14}}>
      <button onClick={autoMatch} style={{display:"flex",alignItems:"center",gap:6,padding:"9px 18px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}><Ic n="ti-wand" size={14} style={{color:"#fff"}}/>Auto-Match All</button>
      <button onClick={()=>{setBank(D.bankLines.map(b=>({...b})));setBook(D.bookLedger.map(b=>({...b})));setPairs([]);setSelB(null);setSelL(null);}} style={{padding:"9px 18px",borderRadius:8,background:C.s1,border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer"}}>Reset</button>
      {pairs.length>0&&<div style={{fontSize:11,color:C.sec,alignSelf:"center"}}>{pairs.length} pairs matched · R{pairs.reduce((s,p)=>s+p.amount,0).toLocaleString()} reconciled</div>}
    </div>
    <Card><CardHead title="Reconciliation Statement"/>
      <div style={{padding:"16px 20px"}}>
        {[["Bank Statement Balance","R48,720",C.text],["Less: Outstanding checks","R0.00",C.r],["Plus: Deposits in transit","R0.00",C.g]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"5px 0",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{color:it[2],fontWeight:600}}>{it[1]}</span></div>)}
        <div style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"8px 0",fontWeight:800}}><span>Adjusted Bank Balance</span><span style={{color:C.p}}>R{adjBank.toLocaleString()}</span></div>
        <div style={{height:1,background:C.border,margin:"8px 0"}}/>
        {[["Book Balance (FlowDesk)","R47,900",C.text],["Plus: Bank interest earned","+R350",C.g]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"5px 0",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{color:it[2],fontWeight:600}}>{it[1]}</span></div>)}
        <div style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"8px 0",fontWeight:800}}><span>Adjusted Book Balance</span><span style={{color:C.p}}>R{adjBook.toLocaleString()}</span></div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 16px",borderRadius:8,background:recon?C.gBg:C.aBg,border:"1px solid "+(recon?C.g:C.a)+"30",marginTop:12}}>
          <span style={{fontSize:12,fontWeight:700,color:recon?C.g:C.a}}>Difference</span>
          <span style={{fontSize:15,fontWeight:900,color:recon?C.g:C.r}}>{recon?"R0.00  Reconciled":"R"+Math.abs(diff).toFixed(2)}</span>
        </div>
      </div>
    </Card>
  </div>;
}
function AccPL(){
  const rev=[{n:"Service Revenue — Hair",may:44000,apr:38500},{n:"Service Revenue — Nails & Lashes",may:22000,apr:19200},{n:"Service Revenue — Skin",may:18320,apr:15600},{n:"Product Sales",may:12400,apr:8800}];
  const exp=[{n:"Salaries & Wages",may:48000,apr:45000},{n:"Rent",may:6000,apr:6000},{n:"Cost of Products",may:8600,apr:7200},{n:"Marketing",may:3400,apr:2800},{n:"Utilities",may:2100,apr:1900},{n:"Depreciation",may:1500,apr:1500}];
  const tR=rev.reduce((s,r)=>s+r.may,0),tRA=rev.reduce((s,r)=>s+r.apr,0);
  const tE=exp.reduce((s,e)=>s+e.may,0),tEA=exp.reduce((s,e)=>s+e.apr,0);
  const R=({label,may,apr,bold,indent,color})=><div style={{display:"grid",gridTemplateColumns:"1fr 130px 130px",gap:8,padding:bold?"11px 24px":"9px 24px",borderBottom:"1px solid "+C.border,background:bold?C.s2:"transparent"}}>
    <div style={{fontSize:12,fontWeight:bold?700:400,color:color||C.text,paddingLeft:indent?20:0}}>{label}</div>
    <div style={{fontSize:12,fontWeight:bold?700:500,color:may<0?C.r:color||C.text,textAlign:"right"}}>{may!==null?"R"+Math.abs(may).toLocaleString():"—"}</div>
    <div style={{fontSize:12,color:C.sec,textAlign:"right"}}>{apr!==null?"R"+Math.abs(apr).toLocaleString():"—"}</div>
  </div>;
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:14}}>
      <KPI label="Total Revenue" value={"R"+tR.toLocaleString()} delta={"+R"+(tR-tRA).toLocaleString()} color={C.p} icon="ti-trending-up"/>
      <KPI label="Total Expenses" value={"R"+tE.toLocaleString()} color={C.r} icon="ti-trending-down"/>
      <KPI label="Net Profit" value={"R"+(tR-tE).toLocaleString()} delta={"+13.7%"} color={C.g} icon="ti-coins"/>
    </div>
    <Card>
      <div style={{padding:"16px 24px",borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between"}}>
        <div><div style={{fontSize:15,fontWeight:800,color:C.text}}>Income Statement (P&L)</div><div style={{fontSize:11,color:C.sec}}>Glow Beauty Studio · Month ended 31 May 2026</div></div>
        <button style={{display:"flex",alignItems:"center",gap:5,padding:"8px 14px",borderRadius:8,background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:12,cursor:"pointer"}}><Ic n="ti-download" size={13} style={{color:C.sec}}/>PDF</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 130px 130px",gap:8,padding:"9px 24px",background:C.nav,borderBottom:"1px solid "+C.navB}}>
        {["","May 2026","April 2026"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:"#8bafc8",textTransform:"uppercase",letterSpacing:.6,textAlign:h?"right":"left"}}>{h}</div>)}
      </div>
      <R label="REVENUE" may={null} apr={null} bold/>
      {rev.map(r=><R key={r.n} label={r.n} may={r.may} apr={r.apr} indent/>)}
      <R label="Total Revenue" may={tR} apr={tRA} bold color={C.p}/>
      <div style={{height:8,background:C.s2}}/>
      <R label="EXPENSES" may={null} apr={null} bold/>
      {exp.map(e=><R key={e.n} label={e.n} may={e.may} apr={e.apr} indent/>)}
      <R label="Total Expenses" may={tE} apr={tEA} bold color={C.r}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 130px 130px",gap:8,padding:"16px 24px",background:(tR-tE)>0?C.gBg:C.rBg,borderTop:"2px solid "+((tR-tE)>0?C.g:C.r)}}>
        <div style={{fontSize:14,fontWeight:800,color:C.text}}>NET PROFIT / (LOSS)</div>
        <div style={{fontSize:16,fontWeight:900,color:(tR-tE)>0?C.g:C.r,textAlign:"right"}}>R{(tR-tE).toLocaleString()}</div>
        <div style={{fontSize:14,fontWeight:700,color:C.sec,textAlign:"right"}}>R{(tRA-tEA).toLocaleString()}</div>
      </div>
    </Card>
  </div>;
}
function AccBS(){
  const assets={curr:[{n:"Cash — FNB Business",v:48250},{n:"Petty Cash",v:850},{n:"Accounts Receivable",v:12400},{n:"Inventory",v:8500}],fix:[{n:"Equipment & Furniture",v:45000},{n:"Less: Accumulated Depreciation",v:-12000}]};
  const liab={curr:[{n:"Accounts Payable",v:8600},{n:"VAT Payable",v:4200},{n:"Payroll Liabilities",v:3100}],lt:[{n:"Business Loan — ABSA",v:25000}]};
  const eq=[{n:"Owner's Capital",v:47000},{n:"Retained Earnings (prior)",v:15100},{n:"Net Income (current)",v:15120}];
  const tCA=assets.curr.reduce((s,a)=>s+a.v,0),tFA=assets.fix.reduce((s,a)=>s+a.v,0),tA=tCA+tFA;
  const tCL=liab.curr.reduce((s,l)=>s+l.v,0),tLL=liab.lt.reduce((s,l)=>s+l.v,0),tL=tCL+tLL,tE=eq.reduce((s,e)=>s+e.v,0);
  const Row=({n,v,bold,sub})=><div style={{display:"flex",justifyContent:"space-between",padding:bold?"10px 20px":"8px 20px 8px "+(sub?"36px":"20px"),borderBottom:"1px solid "+C.border,background:bold?C.s2:"transparent"}}>
    <div style={{fontSize:12,fontWeight:bold?700:400,color:C.text}}>{n}</div>
    <div style={{fontSize:bold?13:12,fontWeight:bold?800:500,color:v<0?C.r:bold?C.p:C.text}}>{v!==null?"R"+Math.abs(v).toLocaleString():""}</div>
  </div>;
  const Sec=({t})=><div style={{padding:"8px 20px",background:C.s2,borderBottom:"1px solid "+C.border}}><div style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.6}}>{t}</div></div>;
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:14}}>
      <KPI label="Total Assets" value={"R"+tA.toLocaleString()} color={C.p} icon="ti-building"/>
      <KPI label="Total Liabilities" value={"R"+tL.toLocaleString()} color={C.r} icon="ti-credit-card"/>
      <KPI label="Total Equity" value={"R"+tE.toLocaleString()} color={C.g} icon="ti-coins"/>
      <KPI label="Balance Check" value={tA===tL+tE?"Balanced":"Error"} sub={"A="+(tA===tL+tE?"L+E":tL+tE+" ≠ "+tA)} color={tA===tL+tE?C.g:C.r} icon={tA===tL+tE?"ti-check":"ti-x"}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
      <Card>
        <div style={{padding:"12px 20px",background:C.nav,borderRadius:"10px 10px 0 0"}}><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>ASSETS · As at 31 May 2026</div></div>
        <Sec t="Current Assets"/>{assets.curr.map(a=><Row key={a.n} n={a.n} v={a.v} sub/>)}<Row n="Total Current Assets" v={tCA} bold/>
        <Sec t="Fixed Assets"/>{assets.fix.map(a=><Row key={a.n} n={a.n} v={a.v} sub/>)}<Row n="Total Fixed Assets" v={tFA} bold/>
        <div style={{display:"flex",justifyContent:"space-between",padding:"14px 20px",background:C.nav,borderRadius:"0 0 10px 10px",borderTop:"2px solid "+C.p}}><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>TOTAL ASSETS</div><div style={{fontSize:16,fontWeight:900,color:C.navA}}>R{tA.toLocaleString()}</div></div>
      </Card>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        <Card>
          <div style={{padding:"12px 20px",background:C.nav,borderRadius:"10px 10px 0 0"}}><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>LIABILITIES</div></div>
          <Sec t="Current Liabilities"/>{liab.curr.map(l=><Row key={l.n} n={l.n} v={l.v} sub/>)}<Row n="Total Current Liabilities" v={tCL} bold/>
          <Sec t="Long-term Liabilities"/>{liab.lt.map(l=><Row key={l.n} n={l.n} v={l.v} sub/>)}<Row n="Total Liabilities" v={tL} bold/>
        </Card>
        <Card>
          <div style={{padding:"12px 20px",background:C.nav,borderRadius:"10px 10px 0 0"}}><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>EQUITY</div></div>
          {eq.map(e=><Row key={e.n} n={e.n} v={e.v} sub/>)}<Row n="Total Equity" v={tE} bold/>
          <div style={{display:"flex",justifyContent:"space-between",padding:"14px 20px",background:C.nav,borderRadius:"0 0 10px 10px",borderTop:"2px solid "+C.g}}><div style={{fontSize:12,fontWeight:800,color:"#fff"}}>TOTAL LIABILITIES + EQUITY</div><div style={{fontSize:16,fontWeight:900,color:C.navA}}>R{(tL+tE).toLocaleString()}</div></div>
        </Card>
      </div>
    </div>
  </div>;
}
function AccTrial(){
  const D=useData();
  const tD=D.accounts.reduce((s,a)=>s+a.dr,0),tC=D.accounts.reduce((s,a)=>s+a.cr,0);
  const balanced=Math.abs(tD-tC)<.01;
  const tc={Asset:C.p,Liability:C.r,Equity:C.v,Revenue:C.g,Expense:C.a};
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:14}}>
      <KPI label="Total Debits" value={"R"+tD.toLocaleString()} color={C.p} icon="ti-arrow-bar-right"/>
      <KPI label="Total Credits" value={"R"+tC.toLocaleString()} color={C.v} icon="ti-arrow-bar-left"/>
      <KPI label="Status" value={balanced?"Balanced":"Out of Balance"} sub={balanced?"Debits = Credits ✓":"Difference: R"+Math.abs(tD-tC)} color={balanced?C.g:C.r} icon={balanced?"ti-circle-check":"ti-alert-circle"}/>
    </div>
    <Card>
      <CardHead title="Trial Balance" sub="Glow Beauty Studio · 31 May 2026"/>
      <div style={{display:"grid",gridTemplateColumns:"80px 1fr 120px 120px 80px",gap:8,padding:"9px 20px",background:C.nav,borderBottom:"1px solid "+C.navB}}>
        {["Acct #","Account Name","Debit (Dr)","Credit (Cr)","Type"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:"#8bafc8",textTransform:"uppercase",letterSpacing:.6,textAlign:h.includes("Dr")||h.includes("Cr")?"right":"left"}}>{h}</div>)}
      </div>
      {D.accounts.map((a,i)=><div key={a.id} style={{display:"grid",gridTemplateColumns:"80px 1fr 120px 120px 80px",gap:8,padding:"10px 20px",borderTop:i>0?"1px solid "+C.border:"none",background:i%2===0?"transparent":C.s2+"60"}}>
        <div style={{fontSize:10,color:C.mut,fontFamily:"monospace"}}>{a.id}</div>
        <div style={{fontSize:12,color:C.text}}>{a.name}</div>
        <div style={{fontSize:12,fontWeight:a.dr>0?600:400,color:a.dr>0?C.text:C.mut,textAlign:"right"}}>{a.dr>0?"R"+Number(a.dr||0).toLocaleString():"—"}</div>
        <div style={{fontSize:12,fontWeight:a.cr>0?600:400,color:a.cr>0?C.text:C.mut,textAlign:"right"}}>{a.cr>0?"R"+Number(a.cr||0).toLocaleString():"—"}</div>
        <div style={{textAlign:"right"}}><span style={{fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:8,background:(tc[a.type]||C.sec)+"15",color:tc[a.type]||C.sec}}>{a.type}</span></div>
      </div>)}
      <div style={{display:"grid",gridTemplateColumns:"80px 1fr 120px 120px 80px",gap:8,padding:"12px 20px",background:balanced?C.gBg:C.rBg,borderTop:"2px solid "+(balanced?C.g:C.r)}}>
        <div/><div style={{fontSize:13,fontWeight:800,color:C.text}}>TOTALS</div>
        <div style={{fontSize:14,fontWeight:900,color:C.p,textAlign:"right"}}>R{tD.toLocaleString()}</div>
        <div style={{fontSize:14,fontWeight:900,color:C.v,textAlign:"right"}}>R{tC.toLocaleString()}</div>
        <div style={{textAlign:"right",fontSize:12,fontWeight:700,color:balanced?C.g:C.r}}>{balanced?"✓":"✗"}</div>
      </div>
    </Card>
  </div>;
}
function AccStatement(){
  const txns=[{date:"2026-04-15",desc:"Luxury Facial + Massage",ref:"INV-0033",dr:862.50,cr:0,bal:862.50},{date:"2026-04-18",desc:"Payment received — EFT",ref:"PAY-033",dr:0,cr:862.50,bal:0},{date:"2026-05-09",desc:"Luxury Facial + Massage + Aromatherapy",ref:"INV-0041",dr:997.50,cr:0,bal:997.50}];
  const closing=txns[txns.length-1]?.bal||0;
  return <Card style={{maxWidth:700,margin:"0 auto"}}>
    <div style={{padding:"24px 28px",background:"linear-gradient(135deg,#1e3a5f,#253d6e)",borderRadius:"10px 10px 0 0",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:16}}>
      <div><div style={{fontSize:20,fontWeight:900,color:"#fff",marginBottom:4}}>STATEMENT OF ACCOUNT</div><div style={{fontSize:12,color:"#8bafc8"}}>Glow Beauty Studio · 9 May 2026</div></div>
      <div style={{textAlign:"right"}}><div style={{fontSize:11,color:"#8bafc8",marginBottom:6}}>Billed to</div><div style={{fontSize:14,fontWeight:700,color:"#fff"}}>Priya Pillay</div><div style={{fontSize:11,color:"#8bafc8"}}>priya.pillay@workcorp.co.za</div><div style={{marginTop:10,padding:"8px 16px",background:"rgba(255,255,255,.1)",borderRadius:8,border:"1px solid rgba(255,255,255,.15)"}}><div style={{fontSize:9,color:"#8bafc8"}}>Amount Due</div><div style={{fontSize:20,fontWeight:900,color:closing>0?"#fbbf24":"#68d391"}}>{closing>0?"R"+closing.toFixed(2):"R0.00 — Paid"}</div></div></div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"90px 1fr 90px 110px 110px 90px",gap:8,padding:"9px 24px",background:C.s2,borderBottom:"1px solid "+C.border}}>
      {["Date","Description","Ref","Charges","Payments","Balance"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.4,textAlign:h==="Balance"||h==="Charges"||h==="Payments"?"right":"left"}}>{h}</div>)}
    </div>
    {txns.map((t,i)=><div key={i} style={{display:"grid",gridTemplateColumns:"90px 1fr 90px 110px 110px 90px",gap:8,padding:"11px 24px",borderBottom:"1px solid "+C.border,background:i%2===0?"transparent":C.s2+"60"}}>
      <div style={{fontSize:11,color:C.sec}}>{t.date.slice(5)}</div>
      <div style={{fontSize:12,fontWeight:500,color:C.text}}>{t.desc}</div>
      <div style={{fontSize:10,color:C.mut,fontFamily:"monospace"}}>{t.ref}</div>
      <div style={{fontSize:12,fontWeight:t.dr>0?600:400,color:t.dr>0?C.r:C.mut,textAlign:"right"}}>{t.dr>0?"R"+t.dr.toFixed(2):"—"}</div>
      <div style={{fontSize:12,fontWeight:t.cr>0?600:400,color:t.cr>0?C.g:C.mut,textAlign:"right"}}>{t.cr>0?"R"+t.cr.toFixed(2):"—"}</div>
      <div style={{fontSize:12,fontWeight:700,color:t.bal>0?C.r:C.g,textAlign:"right"}}>R{t.bal.toFixed(2)}</div>
    </div>)}
    <div style={{display:"grid",gridTemplateColumns:"90px 1fr 90px 110px 110px 90px",gap:8,padding:"14px 24px",background:closing>0?C.rBg:C.gBg,borderTop:"2px solid "+(closing>0?C.r:C.g)}}>
      <div/><div style={{fontSize:13,fontWeight:800,color:C.text}}>CLOSING BALANCE</div><div/><div/><div/>
      <div style={{fontSize:15,fontWeight:900,color:closing>0?C.r:C.g,textAlign:"right"}}>R{closing.toFixed(2)}</div>
    </div>
    {closing>0&&<div style={{padding:"14px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div style={{fontSize:12,color:C.sec}}>Payment due within 30 days · Ref: STMT-PILLAY-MAY26</div>
      <button style={{display:"flex",alignItems:"center",gap:6,padding:"9px 18px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}><Ic n="ti-credit-card" size={13} style={{color:"#fff"}}/>Send Payment Link</button>
    </div>}
  </Card>;
}
function AccVAT(){
  const out=[{desc:"Service Revenue — Hair",tax:44000,vat:6600},{desc:"Service Revenue — Nails & Lashes",tax:22000,vat:3300},{desc:"Service Revenue — Skin",tax:18320,vat:2748},{desc:"Product Sales",tax:12400,vat:1860}];
  const inp=[{desc:"Supplies & Products",tax:8600,vat:1290},{desc:"Marketing",tax:3400,vat:510},{desc:"Utilities",tax:2100,vat:315},{desc:"Rent (VAT exempt)",tax:0,vat:0}];
  const tO=out.reduce((s,v)=>s+v.vat,0),tI=inp.reduce((s,v)=>s+v.vat,0),net=tO-tI;
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:14}}>
      <KPI label="Output VAT (collected)" value={"R"+tO.toLocaleString()} sub="From clients" color={C.p} icon="ti-arrow-bar-right"/>
      <KPI label="Input VAT (claimable)" value={"R"+tI.toLocaleString()} sub="On purchases" color={C.v} icon="ti-arrow-bar-left"/>
      <KPI label="Net VAT Payable to SARS" value={"R"+net.toLocaleString()} sub="Due 25 June 2026" color={C.r} icon="ti-building-bank"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
      {[{title:"Output VAT (Sales)",data:out,color:C.p},{title:"Input VAT (Purchases)",data:inp,color:C.v}].map(col=><Card key={col.title}>
        <CardHead title={col.title}/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 100px 80px",gap:8,padding:"7px 20px",background:C.s2,borderBottom:"1px solid "+C.border}}>
          {["Description","Taxable","VAT"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.4,textAlign:h==="Description"?"left":"right"}}>{h}</div>)}
        </div>
        {col.data.map((v,i)=><div key={i} style={{display:"grid",gridTemplateColumns:"1fr 100px 80px",gap:8,padding:"10px 20px",borderTop:i>0?"1px solid "+C.border:"none"}}>
          <div style={{fontSize:12,color:C.text}}>{v.desc}</div>
          <div style={{fontSize:12,color:C.sec,textAlign:"right"}}>{v.tax>0?"R"+Number(v.tax||0).toLocaleString():"Exempt"}</div>
          <div style={{fontSize:12,fontWeight:v.vat>0?600:400,color:v.vat>0?col.color:C.mut,textAlign:"right"}}>{v.vat>0?"R"+Number(v.vat||0).toLocaleString():"—"}</div>
        </div>)}
        <div style={{display:"grid",gridTemplateColumns:"1fr 100px 80px",gap:8,padding:"10px 20px",background:col.color+"10",borderTop:"1px solid "+C.border}}>
          <div style={{fontSize:12,fontWeight:700,color:C.text}}>Total</div>
          <div style={{fontSize:12,fontWeight:700,color:C.sec,textAlign:"right"}}>R{col.data.reduce((s,v)=>s+v.tax,0).toLocaleString()}</div>
          <div style={{fontSize:13,fontWeight:800,color:col.color,textAlign:"right"}}>R{(col===col?tO:tI).toLocaleString()}</div>
        </div>
      </Card>)}
    </div>
    <Card>
      <CardHead title="VAT Return Summary — May 2026"/>
      <div style={{padding:"20px 24px"}}>
        {[["Total Taxable Supplies","R"+out.reduce((s,v)=>s+v.tax,0).toLocaleString(),C.text],["Output VAT (15%)","R"+tO.toLocaleString(),C.p],["Less: Input VAT claimable","(R"+tI.toLocaleString()+")",C.v]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"7px 0",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{fontWeight:700,color:it[2]}}>{it[1]}</span></div>)}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 16px",background:C.rBg,borderRadius:8,border:"1px solid "+C.r+"30",marginTop:12}}>
          <div><div style={{fontSize:14,fontWeight:800,color:C.text}}>NET VAT PAYABLE TO SARS</div><div style={{fontSize:11,color:C.sec,marginTop:2}}>Due 25 June 2026 · VAT201 return </div></div>
          <div style={{fontSize:24,fontWeight:900,color:C.r}}>R{net.toLocaleString()}</div>
        </div>
        <button style={{marginTop:14,display:"flex",alignItems:"center",gap:6,padding:"10px 18px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}><Ic n="ti-external-link" size={13} style={{color:"#fff"}}/>Submit to SARS eFiling</button>
      </div>
    </Card>
  </div>;
}
function PageAccounting(){
  const D=useData();
  const [tab,setTab]=useState("overview");
  const render=()=>{const m={overview:<AccOverview/>,accounts:<AccAccounts/>,journal:<AccJournal/>,reconcile:<AccReconcile/>,pl:<AccPL/>,bs:<AccBS/>,trial:<AccTrial/>,statement:<AccStatement/>,vat:<AccVAT/>};return m[tab]||null;};
  return <div>
    <div style={{display:"flex",gap:4,marginBottom:20,overflowX:"auto",paddingBottom:4}}>
      {ACC_TABS.map(t=><button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"7px 16px",borderRadius:7,border:"1px solid "+(tab===t.id?C.p:C.border),background:tab===t.id?C.pBg:C.s1,color:tab===t.id?C.p:C.sec,fontSize:12,fontWeight:tab===t.id?700:400,cursor:"pointer",whiteSpace:"nowrap",boxShadow:C.sh}}>{t.label}</button>)}
    </div>
    {render()}
  </div>;
}

/* ─── D.services ───────────────────────────────────────────────────────────── */
function PageServices(){
  const D=useData();
  const cats=[...new Set(D.services.map(s=>s.cat))];
  return <div>
    {cats.map(cat=><div key={cat} style={{marginBottom:16}}>
      <div style={{fontSize:11,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.6,marginBottom:8}}>{cat}</div>
      <Card>{D.services.filter(s=>s.cat===cat).map((svc,i,arr)=><div key={svc.id} style={{display:"flex",gap:14,alignItems:"center",padding:"14px 20px",borderBottom:i<arr.length-1?"1px solid "+C.border:"none"}}>
        <div style={{width:40,height:40,borderRadius:9,background:svc.color+"15",border:"1px solid "+svc.color+"30",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n={svc.icon} size={18} style={{color:svc.color}}/></div>
        <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:C.text}}>{svc.name}</div>
          <div style={{fontSize:11,color:C.sec,marginTop:2,display:"flex",gap:12}}>
            <span>{svc.dur} min</span><span>{svc.buffer>0?"+ "+svc.buffer+"m buffer":""}</span>
            <span>Deposit: {svc.deposit>0?"R"+svc.deposit:"None"}</span>
            <span>Staff: {D.staff.filter(s=>svc.staffIds.includes(s.id)).map(s=>s.name).join(", ")}</span>
          </div>
        </div>
        <div style={{textAlign:"right"}}><div style={{fontSize:17,fontWeight:800,color:C.p}}>R{Number(svc.price||0).toLocaleString()}</div><div style={{fontSize:10,color:C.sec}}>per session</div></div>
        <div style={{display:"flex",gap:6}}>
          <button style={{padding:"6px 12px",borderRadius:7,background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:11,cursor:"pointer"}}><Ic n="ti-pencil" size={13} style={{color:C.sec}}/></button>
        </div>
      </div>)}</Card>
    </div>)}
    <button style={{display:"flex",alignItems:"center",gap:6,padding:"10px 18px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}>
      <Ic n="ti-plus" size={14} style={{color:"#fff"}}/>Add Service
    </button>
  </div>;
}

/* ─── D.staff ──────────────────────────────────────────────────────────────── */
function PageStaff(){
  const D=useData();
  const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  return <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
    {D.staff.map(s=><Card key={s.id}>
      <div style={{padding:"16px 20px",borderBottom:"1px solid "+C.border,display:"flex",gap:12,alignItems:"center"}}>
        <div style={{width:46,height:46,borderRadius:"50%",background:s.color+"20",border:"2px solid "+s.color+"40",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,color:s.color,flexShrink:0}}>{s.av}</div>
        <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700,color:C.text}}>{s.name}</div><div style={{fontSize:11,color:C.sec}}>{s.role}</div><div style={{fontSize:10,color:C.sec,marginTop:2}}>{s.appts} appts · R{Number(s.rev||0).toLocaleString()} this month</div></div>
        <button style={{padding:"6px 12px",borderRadius:7,background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:11,cursor:"pointer"}}>Edit</button>
      </div>
      <div style={{padding:"12px 20px",borderBottom:"1px solid "+C.border}}>
        <div style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.5,marginBottom:8}}>Working Days</div>
        <div style={{display:"flex",gap:4}}>
          {days.map(d=><div key={d} style={{width:28,height:28,borderRadius:6,background:s.days.includes(d)?s.color+"20":C.s2,border:"1px solid "+(s.days.includes(d)?s.color+"40":C.border),display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:700,color:s.days.includes(d)?s.color:C.mut}}>{d.slice(0,1)}</div>)}
        </div>
      </div>
      <div style={{padding:"12px 20px",borderBottom:"1px solid "+C.border}}>
        <div style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.5,marginBottom:6}}>Hours: {s.hours.s} – {s.hours.e}</div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
          {D.services.filter(sv=>sv.staffIds.includes(s.id)).map(sv=><span key={sv.id} style={{fontSize:10,padding:"3px 8px",borderRadius:12,background:s.color+"15",color:s.color,fontWeight:600}}>{sv.name.split(" ")[0]}</span>)}
        </div>
      </div>
      <div style={{padding:"12px 20px",display:"flex",alignItems:"center",gap:10}}>
        <div style={{flex:1,display:"flex",alignItems:"center",gap:3}}><Ic n="ti-star-filled" size={13} style={{color:C.a}}/><span style={{fontSize:13,fontWeight:700,color:C.text}}>{s.rating}</span><span style={{fontSize:11,color:C.sec,marginLeft:4}}>rating</span></div>
        <button style={{padding:"7px 14px",borderRadius:7,background:C.pBg,border:"1px solid "+C.p+"40",color:C.p,fontSize:11,fontWeight:600,cursor:"pointer"}}>View Schedule</button>
      </div>
    </Card>)}
  </div>;
}

/* ─── WHATSAPP ───────────────────────────────────────────────────────────── */
function PageWhatsApp(){
  const D=useData();
  const [convos,setConvos]=useState(D.conversations);
  const [active,setActive]=useState(null);
  const [input,setInput]=useState("");
  function send(){
    if(!input.trim()||active===null) return;
    const lo=input.toLowerCase();
    const u={from:"client",text:input,time:"Now"};
    let b;
    if(lo.includes("book")||lo.includes("appointment")) b={from:"bot",text:"Book here: glow.flowdesk.co/book?ref=wa",time:"Now",isLink:true};
    else if(lo.includes("price")||lo.includes("cost")) b={from:"bot",text:"Prices:\n- Cuts: R180-R320\n- Colour: R450-R1,800\n- Facials: R450-R750\n- Nails: R180-R480",time:"Now"};
    else if(lo.includes("pay")) b={from:"bot",text:"Pay here: pay.flowdesk.co/ref/GL-"+Math.floor(Math.random()*9000+1000),time:"Now",isLink:true};
    else b={from:"bot",text:"Thanks! Try 'book', 'price' or 'pay'.",time:"Now"};
    setConvos(p=>p.map((c,i)=>i===active?{...c,msgs:[...c.msgs,u,b],preview:input,unread:0}:c));
    setInput("");
  }
  const cur=active!==null?convos[active]:null;
  return <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:10,overflow:"hidden",boxShadow:C.sh}}>
    <div style={{display:"grid",gridTemplateColumns:"260px 1fr"}}>
      <div style={{borderRight:"1px solid "+C.border,background:C.s2}}>
        <div style={{padding:"14px 16px",borderBottom:"1px solid "+C.border}}>
          <div style={{fontSize:13,fontWeight:700,color:C.text}}>WhatsApp Inbox</div>
          <div style={{display:"flex",gap:6,alignItems:"center",marginTop:3}}><div style={{width:6,height:6,borderRadius:"50%",background:C.g}}/><span style={{fontSize:11,color:C.g,fontWeight:600}}>Connected · Meta API</span></div>
        </div>
        {convos.map((c,i)=><div key={c.id} onClick={()=>setActive(i)} style={{display:"flex",gap:10,padding:"12px 14px",borderBottom:"1px solid "+C.border,cursor:"pointer",background:active===i?C.pBg:"transparent",alignItems:"flex-start"}}>
          <Av i={c.av} size={34}/><div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><div style={{fontSize:12,fontWeight:700,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.name}</div><div style={{fontSize:10,color:C.sec,flexShrink:0}}>{c.time}</div></div>
            <div style={{fontSize:11,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.preview}</div>
          </div>
          {c.unread>0&&<div style={{width:18,height:18,borderRadius:"50%",background:C.p,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,color:"#fff",flexShrink:0}}>{c.unread}</div>}
        </div>)}
      </div>
      <div style={{display:"flex",flexDirection:"column",minHeight:500}}>
        {!cur?<div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",color:C.sec,fontSize:13}}>Select a conversation</div>:
        <><div style={{padding:"12px 16px",borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.s2}}>
          <div style={{display:"flex",gap:10,alignItems:"center"}}><Av i={cur.av} size={32}/><div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{cur.name}</div><div style={{fontSize:10,color:C.g}}>Active now</div></div></div>
          <div style={{display:"flex",gap:8}}>
            <button style={{fontSize:10,padding:"5px 10px",borderRadius:6,background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,cursor:"pointer",fontWeight:600}}>Human Mode</button>
            <button style={{fontSize:10,padding:"5px 10px",borderRadius:6,background:C.pBg,border:"1px solid "+C.p+"40",color:C.p,cursor:"pointer",fontWeight:600}}>Profile</button>
          </div>
        </div>
        <div style={{flex:1,padding:16,display:"flex",flexDirection:"column",gap:10,background:C.bg}}>
          {cur.msgs.map((m,i)=><div key={i} style={{display:"flex",justifyContent:m.from==="client"?"flex-end":"flex-start",gap:6,alignItems:"flex-end"}}>
            {m.from==="bot"&&<div style={{width:22,height:22,borderRadius:"50%",background:C.pBg,border:"1px solid "+C.p+"40",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n="ti-robot" size={11} style={{color:C.p}}/></div>}
            <div style={{maxWidth:"72%",padding:"8px 12px",borderRadius:m.from==="client"?"12px 12px 4px 12px":"12px 12px 12px 4px",background:m.from==="client"?C.p:C.s1,border:m.from==="client"?"none":"1px solid "+C.border,boxShadow:m.from==="client"?"none":C.sh,fontSize:12,color:m.from==="client"?"#fff":m.isLink?C.p:C.text,lineHeight:1.5,whiteSpace:"pre-line"}}>
              {m.text}<div style={{fontSize:9,marginTop:4,textAlign:"right",color:m.from==="client"?"rgba(255,255,255,.7)":C.mut}}>{m.time}{m.from==="bot"?" · Bot":""}</div>
            </div>
          </div>)}
        </div>
        <div style={{padding:12,borderTop:"1px solid "+C.border,background:C.s1}}>
          <div style={{display:"flex",gap:6,marginBottom:8}}>
            {[["ti-calendar","Book Link",C.p],["ti-credit-card","Pay Link",C.v],["ti-template","Templates",C.g]].map(it=><button key={it[1]} style={{display:"flex",alignItems:"center",gap:4,fontSize:10,padding:"5px 8px",borderRadius:6,background:it[2]+"10",border:"1px solid "+it[2]+"25",color:it[2],cursor:"pointer",fontWeight:600}}><Ic n={it[0]} size={11} style={{color:it[2]}}/>{it[1]}</button>)}
          </div>
          <div style={{display:"flex",gap:8}}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder='Try "book", "price" or "pay"' style={{...inp,background:C.s2}}/>
            <button onClick={send} style={{display:"flex",alignItems:"center",gap:6,padding:"9px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}><Ic n="ti-send" size={13} style={{color:"#fff"}}/>Send</button>
          </div>
        </div></>}
      </div>
    </div>
  </div>;
}

/* ─── MARKETING ──────────────────────────────────────────────────────────── */
function PageMarketing(){
  const cmp=[{name:"May Re-engagement",type:"WhatsApp",seg:"Inactive 21+ days",sent:34,open:28,clicked:19,booked:11,status:"active",rev:"R8,240"},{name:"Birthday Offers — June",type:"Email + WA",seg:"Birthdays in June",sent:12,open:10,clicked:8,booked:6,status:"scheduled",rev:"R4,500"},{name:"VIP Thank You",type:"Email",seg:"VIP clients",sent:18,open:16,clicked:10,booked:0,status:"completed",rev:"R0"},{name:"Facial Service Launch",type:"SMS + WA",seg:"All active",sent:143,open:89,clicked:54,booked:22,status:"completed",rev:"R16,500"}];
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:16}}>
      <KPI label="Campaigns" value="4" sub="2 done · 1 active" color={C.p} icon="ti-speakerphone"/>
      <KPI label="Messages Sent" value="207" color={C.v} icon="ti-send"/>
      <KPI label="Revenue" value="R29.2K" sub="From campaigns" color={C.g} icon="ti-cash"/>
      <KPI label="Open Rate" value="78%" sub="Industry avg: 42%" color={C.a} icon="ti-mail-opened"/>
    </div>
    <Card>
      {cmp.map((c,i)=><div key={c.name} style={{padding:"16px 20px",borderTop:i>0?"1px solid "+C.border:"none"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10,flexWrap:"wrap",gap:8}}>
          <div><div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:2}}>{c.name}</div><div style={{fontSize:11,color:C.sec}}>{c.type} · {c.seg}</div></div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{fontSize:13,fontWeight:700,color:C.g}}>{c.rev}</span><Tag label={c.status}/></div>
        </div>
        <div style={{display:"flex",gap:24}}>
          {[["Sent",c.sent,C.sec],["Opened",c.open,C.p],["Clicked",c.clicked,C.v],["Booked",c.booked,C.g],["Conv.",(c.sent>0?Math.round(c.booked/c.sent*100):0)+"%",C.a]].map(it=><div key={it[0]} style={{textAlign:"center"}}><div style={{fontSize:18,fontWeight:800,color:it[2]}}>{it[1]}</div><div style={{fontSize:9,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>{it[0]}</div></div>)}
        </div>
      </div>)}
    </Card>
    <button style={{marginTop:14,display:"flex",alignItems:"center",gap:6,padding:"10px 18px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}><Ic n="ti-plus" size={14} style={{color:"#fff"}}/>New Campaign</button>
  </div>;
}

/* ─── NEW APPOINTMENT MODAL ──────────────────────────────────────────────── */
function ModalNewAppt({day,startMin,onClose,onAdd}){
  const D=useData();
  const services=D.services||[], staff=D.staff||[], clients=D.clients||[];
  const [step,setStep]=useState(1);
  const [svcId,setSvcId]=useState(null);
  const [staffId,setStaffId]=useState(null);
  const [q,setQ]=useState("");
  const [selDay,setSelDay]=useState(day||WEEK_DAYS[0]);
  const [selTime,setSelTime]=useState(startMin?minToTime(startMin):"09:00");
  const [f,setF]=useState({first:"",last:"",email:"",phone:"",cell:"",company:"",notes:"",deposit:""});
  const up=(k,v)=>setF(x=>({...x,[k]:v}));

  const svc=services.find(s=>s.id===svcId);
  const eligible=svc?staff.filter(s=>!svc.staffIds?.length||svc.staffIds.includes(s.id)):staff;
  const price=svc?priceFor(staffId,svc):0;
  const matches=services.filter(s=>
    s.name.toLowerCase().includes(q.toLowerCase())||
    (s.cat||"").toLowerCase().includes(q.toLowerCase()));

  const inp={width:"100%",padding:"10px 12px",borderRadius:8,border:"1px solid "+C.border,
    fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:"inherit"};
  const lbl={fontSize:11,color:C.sec,marginBottom:5,fontWeight:600};
  const canNext=()=>step===1?!!svcId&&staffId!=null:step===2?true:(f.first&&(f.phone||f.cell));

  function save(){
    onAdd({id:Date.now(),day:selDay,start:timeToMin(selTime),dur:svc?.dur||60,
      client:((f.first+" "+f.last).trim())||"New Client",
      serviceId:svcId,staffId,status:"confirmed",paid:false,amount:price,
      email:f.email,phone:f.phone,cell:f.cell,company:f.company,notes:f.notes});
    onClose();
  }

  return <div style={{display:"flex",alignItems:"center",justifyContent:"center",
    background:"rgba(0,0,0,.45)",minHeight:"100vh",padding:24,boxSizing:"border-box"}}>
    <div style={{background:C.s1,borderRadius:14,width:520,maxWidth:"96vw",maxHeight:"92vh",
      overflowY:"auto",boxShadow:C.shM}}>

      <div style={{padding:"16px 22px",background:C.nav,display:"flex",
        justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:2}}>
        <div><div style={{fontSize:15,fontWeight:800,color:"#fff"}}>New Appointment</div>
          <div style={{fontSize:11,color:C.navT}}>Step {step} of 3</div></div>
        <button onClick={onClose} style={{background:"rgba(255,255,255,.1)",
          border:"1px solid rgba(255,255,255,.2)",borderRadius:7,padding:"6px 10px",cursor:"pointer"}}>
          <Ic n="ti-x" size={15} style={{color:"#fff"}}/></button>
      </div>

      <div style={{display:"flex",gap:4,padding:"12px 22px",background:C.s2}}>
        {["Service & Therapist","Date & Time","Client Details"].map((l,i)=>
          <div key={l} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            <div style={{width:22,height:22,borderRadius:"50%",display:"flex",alignItems:"center",
              justifyContent:"center",background:step>i+1?C.g:step===i+1?C.p:C.border}}>
              {step>i+1?<Ic n="ti-check" size={11} style={{color:"#fff"}}/>
                :<span style={{fontSize:10,fontWeight:700,color:step===i+1?"#fff":C.sec}}>{i+1}</span>}</div>
            <div style={{fontSize:8,color:step===i+1?C.p:C.sec,fontWeight:step===i+1?700:400,
              textTransform:"uppercase",letterSpacing:.3,textAlign:"center"}}>{l}</div>
          </div>)}
      </div>

      <div style={{padding:"18px 22px"}}>
        {step===1&&<div>
          <div style={{...lbl,marginBottom:6}}>Search for a service</div>
          <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:8,padding:"9px 12px",
            display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <Ic n="ti-search" size={14} style={{color:C.mut}}/>
            <input autoFocus value={q} onChange={e=>setQ(e.target.value)}
              placeholder="Type to find a service…"
              style={{background:"none",border:"none",outline:"none",fontSize:14,width:"100%"}}/>
            {q&&<span onClick={()=>setQ("")} style={{cursor:"pointer",color:C.mut}}>×</span>}
          </div>
          <div style={{maxHeight:190,overflowY:"auto",marginBottom:14}}>
            {matches.map(s=>{const on=svcId===s.id;
              return <div key={s.id} onClick={()=>setSvcId(s.id)}
                style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                  padding:"10px 12px",marginBottom:6,borderRadius:9,cursor:"pointer",
                  border:"2px solid "+(on?C.p:C.border),background:on?C.pBg:"#fff"}}>
                <div><div style={{fontSize:13,fontWeight:700,color:on?C.p:C.text}}>{s.name}</div>
                  <div style={{fontSize:11,color:C.sec}}>{s.cat} · {s.dur} min</div></div>
                <div style={{fontSize:13,fontWeight:800,color:C.text}}>R{s.price}</div>
              </div>;})}
            {!matches.length&&<div style={{padding:16,textAlign:"center",color:C.sec,fontSize:12}}>
              No services match "{q}"</div>}
          </div>

          {svc&&<div>
            <div style={lbl}>Therapist — each may charge their own price</div>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {eligible.map(s=>{const on=staffId===s.id;const p=priceFor(s.id,svc);
                return <div key={s.id} onClick={()=>setStaffId(s.id)}
                  style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                    padding:"9px 12px",borderRadius:9,cursor:"pointer",
                    border:"2px solid "+(on?s.color:C.border),background:on?s.color+"12":"#fff"}}>
                  <div style={{display:"flex",alignItems:"center",gap:9}}>
                    <div style={{width:26,height:26,borderRadius:"50%",background:s.color+"22",
                      display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,
                      fontWeight:700,color:s.color}}>{s.av}</div>
                    <div><div style={{fontSize:12,fontWeight:700,color:C.text}}>{s.name}</div>
                      <div style={{fontSize:10,color:C.sec}}>{s.role}</div></div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:13,fontWeight:800,color:s.color}}>R{p}</div>
                    {p!==svc.price&&<div style={{fontSize:9,color:C.sec}}>std R{svc.price}</div>}
                  </div>
                </div>;})}
            </div>
          </div>}
        </div>}

        {step===2&&<div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
            <div><div style={lbl}>Day</div>
              <select value={selDay} onChange={e=>setSelDay(e.target.value)} style={inp}>
                {WEEK_DAYS.map(d=><option key={d} value={d}>{d}</option>)}</select></div>
            <div><div style={lbl}>Start time</div>
              <select value={selTime} onChange={e=>setSelTime(e.target.value)} style={inp}>
                {Array.from({length:22}).map((_,i)=>{const m=480+i*30;
                  return <option key={m} value={minToTime(m)}>{minToTime(m)}</option>;})}</select></div>
          </div>
          {svc&&<div style={{background:C.pBg,border:"1px solid "+C.p+"35",borderRadius:9,padding:"12px 14px"}}>
            <div style={{fontSize:13,fontWeight:700,color:C.p,marginBottom:3}}>{svc.name}</div>
            <div style={{fontSize:12,color:C.sec}}>
              {selDay} · {selTime} → {minToTime(timeToMin(selTime)+(svc.dur||60))} ({svc.dur} min)</div>
            <div style={{fontSize:12,color:C.text,fontWeight:700,marginTop:5}}>
              {(staff.find(s=>s.id===staffId)||{}).name} · R{price}</div>
          </div>}
        </div>}

        {step===3&&<div>
          {clients.length>0&&<div style={{marginBottom:12}}>
            <div style={lbl}>Existing client</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {clients.slice(0,5).map(c=>
                <div key={c.id} onClick={()=>{const p=c.name.split(" ");
                  setF(x=>({...x,first:p[0]||"",last:p.slice(1).join(" "),
                    email:c.email||"",phone:c.phone||""}));}}
                  style={{padding:"5px 11px",borderRadius:16,cursor:"pointer",fontSize:11,
                    fontWeight:600,border:"1px solid "+C.border,background:C.s2,color:C.text}}>
                  {c.name}</div>)}
            </div>
          </div>}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div><div style={lbl}>First name *</div>
              <input value={f.first} onChange={e=>up("first",e.target.value)} style={inp}/></div>
            <div><div style={lbl}>Last name</div>
              <input value={f.last} onChange={e=>up("last",e.target.value)} style={inp}/></div>
          </div>
          <div style={{marginBottom:12}}><div style={lbl}>Email</div>
            <input type="email" value={f.email} onChange={e=>up("email",e.target.value)} style={inp}/></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div><div style={lbl}>Phone number</div>
              <input type="tel" value={f.phone} onChange={e=>up("phone",e.target.value)}
                placeholder="011 123 4567" style={inp}/></div>
            <div><div style={lbl}>Cellphone number</div>
              <input type="tel" value={f.cell} onChange={e=>up("cell",e.target.value)}
                placeholder="+27 82 000 0000" style={inp}/></div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div><div style={lbl}>Company</div>
              <input value={f.company} onChange={e=>up("company",e.target.value)} style={inp}/></div>
            <div><div style={lbl}>Deposit paid (R)</div>
              <input type="number" value={f.deposit} onChange={e=>up("deposit",e.target.value)}
                placeholder={svc?.deposit||"0"} style={inp}/></div>
          </div>
          <div><div style={lbl}>Notes for this treatment</div>
            <textarea value={f.notes} onChange={e=>up("notes",e.target.value)}
              placeholder="Allergies, preferences, skin concerns…"
              style={{...inp,minHeight:60,resize:"vertical"}}/></div>
        </div>}
      </div>

      <div style={{padding:"12px 22px",borderTop:"1px solid "+C.border,background:C.s2,
        display:"flex",gap:10,position:"sticky",bottom:0}}>
        {step>1&&<button onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:"11px",borderRadius:8,
          background:"#fff",border:"1px solid "+C.border,color:C.sec,fontSize:13,cursor:"pointer"}}>Back</button>}
        <button onClick={()=>step<3?canNext()&&setStep(s=>s+1):save()} disabled={!canNext()}
          style={{flex:2,padding:"11px",borderRadius:8,border:"none",
            background:canNext()?C.p:C.s3,color:canNext()?"#fff":C.mut,fontSize:13,fontWeight:700,
            cursor:canNext()?"pointer":"default"}}>
          {step<3?"Continue →":"Book Appointment"+(price?" · R"+price:"")}</button>
      </div>
    </div>
  </div>;
}
function BookingPage({onClose}){
  const D=useData();
  const [step,setStep]=useState(1),[svc,setSvc]=useState(null),[staff,setStaff]=useState(null);
  const [calMonth,setCalMonth]=useState(4),[calYear]=useState(2026),[day,setDay]=useState(null),[time,setTime]=useState(null);
  const [form,setForm]=useState({first:"",last:"",email:"",phone:"",notes:""});
  const [done,setDone]=useState(false),[catFilt,setCatFilt]=useState("All");
  const cats=["All","Hair","Nails","Skin","Lashes"];
  const shownSvcs=catFilt==="All"?D.bookServices:D.bookServices.filter(s=>s.cat===catFilt);
  const monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dayNames=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const daysInMonth=new Date(calYear,calMonth+1,0).getDate();
  const firstDay=new Date(calYear,calMonth,1).getDay();
  const fullyBooked=[13,20,21,27,28];
  const weekends=[];
  for(let d=1;d<=daysInMonth;d++){const dow=new Date(calYear,calMonth,d).getDay();if(dow===0||dow===6)weekends.push(d);}
  const todayNum=calMonth===4&&calYear===2026?9:0;
  function getSlots(){if(!svc||!day) return [];const taken=BOOKED_SLOTS[day]||[];const slots=[];let cur=9*60;while(cur+svc.dur<=17*60){const h=Math.floor(cur/60),m=cur%60;const t=(h<10?"0":"")+h+":"+(m===0?"00":"30");slots.push({t,ok:!taken.includes(t)});cur+=30;}return slots;}
  function upd(k,v){setForm(f=>({...f,[k]:v}));}
  function canNext(){if(step===1) return !!svc;if(step===2) return staff!==null;if(step===3) return !!day;if(step===4) return !!time;if(step===5) return form.first&&form.last&&form.email&&form.phone;return true;}
  const STEPS=["Service","Staff","Date","Time","Details","Confirm"];
  const bi={background:"#fff",border:"1px solid "+C.border,borderRadius:8,padding:"10px 12px",color:C.text,fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"inherit",width:"100%"};

  if(done) return <div style={{minHeight:"100vh",background:"#f7fbfc",display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
    <div style={{textAlign:"center",maxWidth:400}}>
      <div style={{width:72,height:72,borderRadius:"50%",background:C.gBg,border:"2px solid "+C.g+"40",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}><Ic n="ti-check" size={32} style={{color:C.g}}/></div>
      <div style={{fontSize:24,fontWeight:800,color:C.text,marginBottom:8}}>Booking Confirmed!</div>
      <div style={{fontSize:14,color:C.sec,marginBottom:24,lineHeight:1.6}}>Confirmation sent to <strong style={{color:C.text}}>{form.email}</strong> and a WhatsApp reminder will follow.</div>
      <div style={{background:"#fff",border:"1px solid "+C.border,borderRadius:12,padding:20,marginBottom:24,textAlign:"left",boxShadow:C.sh}}>
        <div style={{fontSize:10,fontWeight:700,color:C.p,letterSpacing:.6,marginBottom:12,textTransform:"uppercase"}}>Booking Summary</div>
        {[[svc?.name,"R"+(svc?.price.toLocaleString())],[staff?.id===0?"First available":staff?.name,svc?.dur+" minutes"],["May "+day+", 2026",time],[form.first+" "+form.last,form.email]].map((it,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"6px 0",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{color:C.text,fontWeight:600}}>{it[1]}</span></div>)}
      </div>
      <div style={{display:"flex",gap:10}}>
        <button onClick={onClose} style={{flex:1,padding:"12px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>Back to Dashboard</button>
        <button onClick={()=>{setDone(false);setStep(1);setSvc(null);setStaff(null);setDay(null);setTime(null);setForm({first:"",last:"",email:"",phone:"",notes:""}); }} style={{flex:1,padding:"12px",borderRadius:9,background:"#fff",border:"1px solid "+C.border,color:C.sec,fontSize:13,cursor:"pointer"}}>Book Another</button>
      </div>
    </div>
  </div>;

  return <div style={{minHeight:"100vh",background:"#f7fbfc",fontFamily:"'Inter','Segoe UI',sans-serif"}}>
    <div style={{background:"#fff",borderBottom:"1px solid "+C.border,padding:"14px 32px",display:"flex",alignItems:"center",justifyContent:"space-between",boxShadow:C.sh}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:36,height:36,borderRadius:9,background:"linear-gradient(135deg,#ec4899,#f472b6)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:900,fontSize:18}}>G</span></div>
        <div><div style={{fontSize:15,fontWeight:800,color:C.text}}>Glow Beauty Studio</div><div style={{fontSize:11,color:C.sec}}>Sandton, Johannesburg · Mon–Sat 9am–5pm</div></div>
      </div>
      <button onClick={onClose} style={{background:"none",border:"1px solid "+C.border,borderRadius:7,padding:"6px 12px",cursor:"pointer",color:C.sec,fontSize:12,display:"flex",alignItems:"center",gap:4}}><Ic n="ti-x" size={13} style={{color:C.sec}}/>Close</button>
    </div>
    <div style={{background:"#fff",borderBottom:"1px solid "+C.border,padding:"10px 32px"}}>
      <div style={{display:"flex",alignItems:"center",maxWidth:560,margin:"0 auto"}}>
        {STEPS.map((s,i)=><div key={s} style={{display:"flex",alignItems:"center",flex:i<STEPS.length-1?1:0}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
            <div style={{width:24,height:24,borderRadius:"50%",background:step>i+1?C.g:step===i+1?C.p:"#f0f4f8",border:"2px solid "+(step>i+1?C.g:step===i+1?C.p:C.border),display:"flex",alignItems:"center",justifyContent:"center"}}>
              {step>i+1?<Ic n="ti-check" size={12} style={{color:"#fff"}}/>:<span style={{fontSize:10,fontWeight:700,color:step===i+1?"#fff":C.mut}}>{i+1}</span>}
            </div>
            <div style={{fontSize:9,color:step===i+1?C.p:C.mut,textTransform:"uppercase",letterSpacing:.4,paddingBottom:10}}>{s}</div>
          </div>
          {i<STEPS.length-1&&<div style={{flex:1,height:2,background:step>i+1?C.g:C.border,margin:"0 4px",marginBottom:14}}/>}
        </div>)}
      </div>
    </div>
    <div style={{maxWidth:600,margin:"0 auto",padding:"28px 24px"}}>
      {step===1&&<div>
        <div style={{marginBottom:20}}><div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Choose a Service</div><div style={{fontSize:14,color:C.sec}}>What would you like to book today?</div></div>
        <div style={{display:"flex",gap:6,marginBottom:16,overflowX:"auto"}}>{cats.map(cat=><button key={cat} onClick={()=>setCatFilt(cat)} style={{padding:"7px 16px",borderRadius:20,border:"1px solid "+(catFilt===cat?C.p:C.border),background:catFilt===cat?C.p:"#fff",color:catFilt===cat?"#fff":C.sec,fontSize:12,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",boxShadow:C.sh}}>{cat}</button>)}</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {shownSvcs.map(s=>{const sel=svc?.id===s.id;return <div key={s.id} onClick={()=>setSvc(s)} style={{display:"flex",gap:16,alignItems:"flex-start",padding:"16px 20px",background:"#fff",border:"2px solid "+(sel?C.p:C.border),borderRadius:12,cursor:"pointer",boxShadow:sel?"0 0 0 4px "+C.p+"18":C.sh}}>
            <div style={{width:44,height:44,borderRadius:10,background:sel?C.p:C.s2,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n={s.icon} size={20} style={{color:sel?"#fff":C.sec}}/></div>
            <div style={{flex:1}}><div style={{fontSize:15,fontWeight:700,color:C.text,marginBottom:3}}>{s.name}</div><div style={{fontSize:13,color:C.sec,marginBottom:8,lineHeight:1.5}}>{s.desc}</div><div style={{display:"flex",gap:16}}><span style={{fontSize:12,color:C.sec,display:"flex",alignItems:"center",gap:4}}><Ic n="ti-clock" size={12} style={{color:C.mut}}/>{s.dur} min</span><span style={{fontSize:15,fontWeight:800,color:C.p}}>R{Number(s.price||0).toLocaleString()}</span></div></div>
            {sel&&<div style={{width:22,height:22,borderRadius:"50%",background:C.p,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n="ti-check" size={13} style={{color:"#fff"}}/></div>}
          </div>})}
        </div>
      </div>}
      {step===2&&<div>
        <div style={{marginBottom:20}}><div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Choose a Team Member</div><div style={{fontSize:14,color:C.sec}}>For {svc?.name}</div></div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {D.bookStaff.map(s=>{const sel=staff?.id===s.id;return <div key={s.id} onClick={()=>setStaff(s)} style={{display:"flex",gap:16,alignItems:"center",padding:"14px 20px",background:"#fff",border:"2px solid "+(sel?C.p:C.border),borderRadius:12,cursor:"pointer",boxShadow:sel?"0 0 0 4px "+C.p+"18":C.sh}}>
            <Av i={s.av} size={46}/><div style={{flex:1}}><div style={{fontSize:15,fontWeight:700,color:C.text}}>{s.name}</div><div style={{fontSize:12,color:C.sec}}>{s.role}</div></div>
            {sel&&<div style={{width:22,height:22,borderRadius:"50%",background:C.p,display:"flex",alignItems:"center",justifyContent:"center"}}><Ic n="ti-check" size={13} style={{color:"#fff"}}/></div>}
          </div>})}
        </div>
      </div>}
      {step===3&&<div>
        <div style={{marginBottom:20}}><div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Pick a Date</div><div style={{fontSize:14,color:C.sec}}>Available dates shown in white</div></div>
        <div style={{background:"#fff",border:"1px solid "+C.border,borderRadius:14,padding:24,boxShadow:C.sh}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <button onClick={()=>setCalMonth(m=>m===0?11:m-1)} style={{width:34,height:34,borderRadius:8,border:"1px solid "+C.border,background:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:C.sh}}><Ic n="ti-chevron-left" size={16} style={{color:C.sec}}/></button>
            <div style={{fontSize:16,fontWeight:700,color:C.text}}>{monthNames[calMonth]} {calYear}</div>
            <button onClick={()=>setCalMonth(m=>m===11?0:m+1)} style={{width:34,height:34,borderRadius:8,border:"1px solid "+C.border,background:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:C.sh}}><Ic n="ti-chevron-right" size={16} style={{color:C.sec}}/></button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:8}}>
            {dayNames.map(d=><div key={d} style={{textAlign:"center",fontSize:10,fontWeight:700,color:C.mut,padding:"4px 0",textTransform:"uppercase",letterSpacing:.4}}>{d}</div>)}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4}}>
            {Array(firstDay).fill(null).map((_,i)=><div key={"e"+i}/>)}
            {Array(daysInMonth).fill(null).map((_,i)=>{const dd=i+1,isPast=dd<todayNum,isWk=weekends.includes(dd),isFull=fullyBooked.includes(dd),avail=!isPast&&!isWk&&!isFull,sel=day===dd;
              return <button key={dd} onClick={()=>avail&&setDay(dd)&&setTime(null)} style={{width:"100%",aspectRatio:"1",borderRadius:9,border:sel?"2px solid "+C.p:"1.5px solid "+(avail?C.border:"transparent"),background:sel?C.p:avail?"#fff":C.s2,color:sel?"#fff":avail?C.text:C.mut,fontSize:13,fontWeight:sel?700:400,cursor:avail?"pointer":"default",boxShadow:avail&&!sel?C.sh:"none"}}>{dd}</button>;
            })}
          </div>
        </div>
      </div>}
      {step===4&&<div>
        <div style={{marginBottom:20}}><div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Choose a Time</div><div style={{fontSize:14,color:C.sec}}>May {day}, 2026 · {svc?.dur} min</div></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
          {getSlots().map(sl=>{const sel=time===sl.t;return <button key={sl.t} onClick={()=>sl.ok&&setTime(sl.t)} style={{padding:"14px 8px",borderRadius:10,border:"2px solid "+(sel?C.p:sl.ok?C.border:"transparent"),background:sel?C.p:sl.ok?"#fff":C.s2,color:sel?"#fff":sl.ok?C.text:C.mut,fontSize:14,fontWeight:sel?700:400,cursor:sl.ok?"pointer":"default",boxShadow:sl.ok&&!sel?C.sh:"none"}}>
            {sl.t}{!sl.ok&&<div style={{fontSize:10,color:C.mut,marginTop:2}}>Booked</div>}
          </button>})}
        </div>
      </div>}
      {step===5&&<div>
        <div style={{marginBottom:20}}><div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Your Details</div><div style={{fontSize:14,color:C.sec}}>We'll send your confirmation here</div></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
          <div><div style={{fontSize:13,color:C.sec,marginBottom:6}}>First Name</div><input value={form.first} onChange={e=>upd("first",e.target.value)} placeholder="Thandi" style={bi}/></div>
          <div><div style={{fontSize:13,color:C.sec,marginBottom:6}}>Last Name</div><input value={form.last} onChange={e=>upd("last",e.target.value)} placeholder="Nkosi" style={bi}/></div>
        </div>
        <div style={{marginBottom:14}}><div style={{fontSize:13,color:C.sec,marginBottom:6}}>Email</div><input type="email" value={form.email} onChange={e=>upd("email",e.target.value)} placeholder="thandi@gmail.com" style={bi}/></div>
        <div style={{marginBottom:14}}><div style={{fontSize:13,color:C.sec,marginBottom:6}}>Phone</div><input type="tel" value={form.phone} onChange={e=>upd("phone",e.target.value)} placeholder="+27 82 000 0000" style={bi}/></div>
        <div style={{marginBottom:16}}><div style={{fontSize:13,color:C.sec,marginBottom:6}}>Notes (optional)</div><textarea value={form.notes} onChange={e=>upd("notes",e.target.value)} placeholder="Allergies, preferences..." style={{...bi,minHeight:64,resize:"vertical"}}/></div>
        <div style={{background:C.pBg,border:"1px solid "+C.p+"40",borderRadius:10,padding:"12px 16px"}}>
          <div style={{fontSize:10,fontWeight:700,color:C.p,marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>Booking Summary</div>
          {[[svc?.name,"R"+(svc?.price)],[staff?.id===0?"First available":staff?.name,svc?.dur+" min"],["May "+day+", 2026",time]].map((it,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"4px 0"}}><span style={{color:C.p}}>{it[0]}</span><span style={{color:C.text,fontWeight:600}}>{it[1]}</span></div>)}
        </div>
      </div>}
      {step===6&&<div>
        <div style={{marginBottom:20}}><div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Confirm Booking</div><div style={{fontSize:14,color:C.sec}}>Review your appointment</div></div>
        <div style={{background:"#fff",border:"1px solid "+C.border,borderRadius:14,overflow:"hidden",marginBottom:16,boxShadow:C.sh}}>
          <div style={{background:"linear-gradient(135deg,#ec4899,#f472b6)",padding:"22px 24px",color:"#fff"}}>
            <div style={{fontSize:10,fontWeight:700,letterSpacing:.8,opacity:.8,marginBottom:6,textTransform:"uppercase"}}>Appointment</div>
            <div style={{fontSize:20,fontWeight:800}}>{svc?.name}</div>
            <div style={{fontSize:13,opacity:.88,marginTop:6}}>May {day}, 2026 at {time} · {svc?.dur} min</div>
          </div>
          <div style={{padding:"16px 24px"}}>
            {[["Team",staff?.id===0?"First available":staff?.name],["Name",form.first+" "+form.last],["Email",form.email],["Phone",form.phone],["Price","R"+(svc?.price.toLocaleString())]].map(it=><div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"7px 0",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{color:C.text,fontWeight:600}}>{it[1]}</span></div>)}
          </div>
        </div>
        <div style={{background:C.gBg,border:"1px solid "+C.g+"30",borderRadius:9,padding:"11px 14px",fontSize:13,color:C.g,display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
          <Ic n="ti-check" size={14} style={{color:C.g}}/>Confirmation email and WhatsApp reminder sent automatically.
        </div>
      </div>}
      <div style={{display:"flex",gap:12,marginTop:24}}>
        {step>1&&<button onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:"13px",borderRadius:9,background:"#fff",border:"1px solid "+C.border,color:C.sec,fontSize:14,cursor:"pointer",fontWeight:500,boxShadow:C.sh}}>Back</button>}
        <button onClick={step<6?()=>{if(canNext())setStep(s=>s+1);}:()=>setDone(true)} style={{flex:2,padding:"13px",borderRadius:9,background:canNext()?C.p:C.s3,border:"none",color:canNext()?"#fff":C.mut,fontSize:14,fontWeight:700,cursor:canNext()?"pointer":"default",boxShadow:canNext()?"0 3px 8px "+C.p+"45":"none"}}>
          {step<6?"Continue":"Confirm Booking"}
        </button>
      </div>
    </div>
  </div>;
}

/* ─── APP ────────────────────────────────────────────────────────────────── */


/* ── module navigation ──────────────────────────────────────────────────── */

/* ═══════════════════════ INVENTORY DATA (Sage-style) ═══════════════════════ */
const DEMO_INIT_PRODUCTS=[
  {id:1,sku:"HR-KER-500",name:"Keratin Treatment 500ml",cat:"Hair Products",cost:280,price:520,qty:2,reorder:5,supplier:"BeautyPro SA",usedIn:[1,2]},
  {id:2,sku:"HR-SHM-1L",name:"Salon Shampoo 1L",cat:"Hair Products",cost:95,price:210,qty:14,reorder:6,supplier:"BeautyPro SA",usedIn:[1,2,3,4]},
  {id:3,sku:"HR-COL-BLD",name:"Colour — Blonde Kit",cat:"Hair Products",cost:180,price:0,qty:8,reorder:4,supplier:"ColorTech",usedIn:[1,2,3]},
  {id:4,sku:"NL-GEL-PNK",name:"Gel Polish — Pink Set",cat:"Nail Products",cost:120,price:260,qty:11,reorder:5,supplier:"NailCo",usedIn:[5,6]},
  {id:5,sku:"NL-ACR-KIT",name:"Acrylic Kit",cat:"Nail Products",cost:340,price:0,qty:3,reorder:3,supplier:"NailCo",usedIn:[6]},
  {id:6,sku:"SK-SER-VIT",name:"Vitamin C Serum 30ml",cat:"Skin Products",cost:210,price:450,qty:9,reorder:4,supplier:"DermaLux",usedIn:[7]},
  {id:7,sku:"SK-MSK-CLY",name:"Clay Mask 250g",cat:"Skin Products",cost:85,price:190,qty:16,reorder:6,supplier:"DermaLux",usedIn:[7]},
  {id:8,sku:"LS-EXT-CLA",name:"Lash Extensions — Classic Tray",cat:"Lash Products",cost:150,price:0,qty:4,reorder:5,supplier:"LashWorld",usedIn:[8]},
  {id:9,sku:"RT-GFT-250",name:"Gift Voucher R250",cat:"Retail",cost:0,price:250,qty:999,reorder:0,supplier:"—",usedIn:[]},
];
const DEMO_SUPPLIERS=[
  {id:1,name:"BeautyPro SA",contact:"orders@beautypro.co.za",phone:"+27 11 234 5678",terms:"30 days",owed:4200,products:3},
  {id:2,name:"ColorTech",contact:"sales@colortech.co.za",phone:"+27 21 555 0123",terms:"COD",owed:0,products:1},
  {id:3,name:"NailCo",contact:"info@nailco.co.za",phone:"+27 31 777 8899",terms:"14 days",owed:1460,products:2},
  {id:4,name:"DermaLux",contact:"orders@dermalux.co.za",phone:"+27 11 888 2233",terms:"30 days",owed:2940,products:2},
  {id:5,name:"LashWorld",contact:"hello@lashworld.co.za",phone:"+27 82 444 5566",terms:"COD",owed:0,products:1},
];
const DEMO_INIT_POS=[
  {id:"PO-0012",supplier:"BeautyPro SA",date:"2026-05-08",items:[{name:"Keratin Treatment 500ml",qty:10,cost:280},{name:"Salon Shampoo 1L",qty:12,cost:95}],status:"sent",expected:"2026-05-15"},
  {id:"PO-0011",supplier:"DermaLux",date:"2026-05-02",items:[{name:"Vitamin C Serum 30ml",qty:8,cost:210},{name:"Clay Mask 250g",qty:10,cost:85}],status:"received",expected:"2026-05-06"},
  {id:"PO-0010",supplier:"NailCo",date:"2026-04-28",items:[{name:"Gel Polish — Pink Set",qty:6,cost:120}],status:"received",expected:"2026-05-02"},
];
const DEMO_STOCK_ADJUSTMENTS=[
  {id:"ADJ-008",date:"2026-05-07",product:"Colour — Blonde Kit",qty:-1,reason:"Damaged in storage",by:"Ayesha K."},
  {id:"ADJ-007",date:"2026-05-05",product:"Gel Polish — Pink Set",qty:-2,reason:"Used for training",by:"Precious M."},
  {id:"ADJ-006",date:"2026-05-01",product:"Salon Shampoo 1L",qty:14,reason:"Stock count correction",by:"Ayesha O."},
];
/* ═══════════ WAVE ACCOUNTING EXTRAS DATA ═══════════ */
const DEMO_ESTIMATES=[
  {id:"EST-0009",client:"Priya Pillay",av:"PP",date:"2026-05-08",items:[{desc:"Bridal package — hair + makeup trial",rate:2400}],status:"sent",expires:"2026-05-22"},
  {id:"EST-0008",client:"Corporate — WorkCorp",av:"PP",date:"2026-05-05",items:[{desc:"Staff wellness day — 10x express facials",rate:4500}],status:"accepted",expires:"2026-05-19"},
  {id:"EST-0007",client:"Jessica van der Berg",av:"JV",date:"2026-04-30",items:[{desc:"Nail art party — 6 guests",rate:2520}],status:"declined",expires:"2026-05-14"},
];
const DEMO_BILLS=[
  {id:"BILL-0034",vendor:"BeautyPro SA",date:"2026-05-08",due:"2026-06-07",amount:3940,status:"pending",cat:"Supplies"},
  {id:"BILL-0033",vendor:"Sandton Property Co",date:"2026-05-01",due:"2026-05-01",amount:6000,status:"paid",cat:"Rent"},
  {id:"BILL-0032",vendor:"City Power",date:"2026-05-05",due:"2026-05-20",amount:420,status:"pending",cat:"Utilities"},
  {id:"BILL-0031",vendor:"DermaLux",date:"2026-04-22",due:"2026-05-22",amount:2940,status:"pending",cat:"Supplies"},
  {id:"BILL-0030",vendor:"NailCo",date:"2026-04-15",due:"2026-04-29",amount:1460,status:"overdue",cat:"Supplies"},
];
const DEMO_AGED_AR=[
  {client:"Priya Pillay",av:"PP",current:997.50,d30:0,d60:0,d90:0},
  {client:"Jessica van der Berg",av:"JV",current:0,d30:483,d60:0,d90:0},
  {client:"Corporate — WorkCorp",av:"PP",current:4500,d30:0,d60:0,d90:0},
  {client:"Keitumetse Mokoena",av:"KM",current:0,d30:0,d60:380,d90:0},
];
const CASHFLOW=[
  {m:"Jan",operating:8200,investing:-4500,financing:-2100},
  {m:"Feb",operating:11400,investing:0,financing:-2100},
  {m:"Mar",operating:13800,investing:-1200,financing:-2100},
  {m:"Apr",operating:15600,investing:0,financing:-2100},
  {m:"May",operating:18240,investing:-800,financing:-2100},
];
/* ═══════════ ACUITY EXTRAS DATA ═══════════ */
const DEMO_PACKAGES=[
  {id:1,name:"Glow Membership — Monthly",price:1200,includes:"1x facial + 1x manicure + 10% off retail",sold:14,active:12,type:"membership"},
  {id:2,name:"Lash Package — 3 Fills",price:1650,includes:"3x lash fills (save R390)",sold:8,active:6,type:"package"},
  {id:3,name:"Bridal Package",price:3800,includes:"Trial + wedding day hair & makeup",sold:3,active:2,type:"package"},
  {id:4,name:"Gift Voucher R500",price:500,includes:"Redeemable on any service",sold:22,active:9,type:"voucher"},
];
const DEMO_WAITLIST=[
  {id:1,client:"Zintle Mabunda",av:"ZM",service:"Balayage Full",pref:"Ayesha K.",dates:"Any weekday after 14:00",added:"2 days ago"},
  {id:2,client:"Naledi L.",av:"NL",service:"Lash Extensions",pref:"Lindiwe Z.",dates:"Sat 16 or Sat 23",added:"1 day ago"},
  {id:3,client:"Sarah Mitchell",av:"SM",service:"Luxury Facial + Massage",pref:"No preference",dates:"This week",added:"4 hours ago"},
];

/* ═══════════════════════ INVENTORY PAGES ═══════════════════════ */
function InvProducts({mob}){
  const D=useData();
  const [products,setProducts]=useState(D.products);
  useEffect(()=>{setProducts(D.products)},[D.products]);
  const [search,setSearch]=useState("");
  const [filter,setFilter]=useState("All");
  const [sel,setSel]=useState(null);
  const cats=["All",...new Set((D.products||[]).map(p=>p.cat))];
  const shown=products.filter(p=>
    (filter==="All"||p.cat===filter)&&
    (p.name.toLowerCase().includes(search.toLowerCase())||p.sku.toLowerCase().includes(search.toLowerCase())));
  const low=products.filter(p=>p.reorder>0&&p.qty<=p.reorder).length;
  const stockValue=products.reduce((s,p)=>s+p.cost*Math.min(p.qty,900),0);
  const edit=(row,key,val)=>setProducts(ps=>ps.map(p=>p.id===row.id?{...p,[key]:val}:p));
  const cols=[
    {key:"sku",label:"SKU",width:"110px",muted:true},
    {key:"name",label:"Product",width:"1.6fr",primary:true,editable:true},
    {key:"cat",label:"Category",width:"110px",muted:true},
    {key:"cost",label:"Cost",width:"90px",align:"right",editable:true,type:"number",prefix:"R"},
    {key:"price",label:"Sell",width:"90px",align:"right",editable:true,type:"number",prefix:"R",
      render:p=>p.price>0?"R"+p.price:"internal"},
    {key:"qty",label:"On Hand",width:"90px",align:"right",editable:true,type:"number"},
    {key:"reorder",label:"Reorder At",width:"90px",align:"right",editable:true,type:"number"},
    {key:"status",label:"",width:"90px",sortable:false,render:p=>
      p.reorder>0&&p.qty<=p.reorder
        ? <span style={{fontSize:9,fontWeight:700,padding:"3px 8px",borderRadius:10,background:C.rBg,color:C.r}}>REORDER</span>
        : <span style={{fontSize:9,fontWeight:700,padding:"3px 8px",borderRadius:10,background:C.gBg,color:"#276749"}}>OK</span>},
  ];
  const selP=products.find(p=>p.id===sel);
  return <div style={{position:"relative",minHeight:400}}>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(4,1fr)",gap:mob?10:14,marginBottom:18}}>
      <KPI mob={mob} label="Products" value={products.length} color={C.p} icon="ti-package"/>
      <KPI mob={mob} label="Stock Value" value={"R"+stockValue.toLocaleString()} color={C.v} icon="ti-coins"/>
      <KPI mob={mob} label="Low Stock" value={low} sub="Below reorder point" color={low?C.r:C.g} icon="ti-alert-triangle"/>
      <KPI mob={mob} label="Suppliers" value={(D.suppliers||[]).length} color={C.a} icon="ti-truck"/>
    </div>
    <Toolbar search={search} setSearch={setSearch} filters={cats} active={filter} setActive={setFilter}
      action="Add Product" placeholder="Search products or SKU…"/>
    <Card><DataTable columns={cols} rows={shown} mob={mob} onEdit={edit}
      onRowClick={p=>setSel(p.id)} selectedId={sel} emptyText="No products yet — add your first one"/></Card>
    <div style={{fontSize:11,color:C.mut,marginTop:8}}>Tip: click any cost, price or quantity to edit it inline.</div>
    <Drawer open={!!selP} onClose={()=>setSel(null)} mob={mob}
      title={selP?.name} subtitle={selP?`SKU ${selP.sku} · ${selP.supplier}`:""}>
      {selP&&<>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
          {[["Cost","R"+selP.cost],["Sell",selP.price>0?"R"+selP.price:"Internal"],
            ["On Hand",selP.qty],["Reorder At",selP.reorder||"—"]].map(x=>
            <div key={x[0]} style={{background:C.s2,border:"1px solid "+C.border,borderRadius:8,padding:"9px 12px"}}>
              <div style={{fontSize:9,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>{x[0]}</div>
              <div style={{fontSize:15,fontWeight:800,color:C.text}}>{x[1]}</div></div>)}
        </div>
        <DrawerRow label="Stock value" value={"R"+(selP.cost*selP.qty).toLocaleString()}/>
        <DrawerRow label="Margin" value={selP.price>0?Math.round((1-selP.cost/selP.price)*100)+"%":"—"}
          color={C.g}/>
        <div style={{fontSize:10,fontWeight:700,color:C.sec,textTransform:"uppercase",
          letterSpacing:.5,margin:"16px 0 7px"}}>Used by services</div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {(D.services||[]).filter(s=>(selP.usedIn||[]).includes(s.id)).map(s=>
            <span key={s.id} style={{fontSize:11,fontWeight:600,padding:"5px 12px",borderRadius:16,
              background:C.pBg,color:C.p,border:"1px solid "+C.p+"25"}}>{s.name}</span>)}
          {!(selP.usedIn||[]).length&&<span style={{fontSize:11,color:C.mut}}>Not linked to any service</span>}
        </div>
        <div style={{display:"flex",gap:8,marginTop:18}}>
          <button onClick={()=>edit(selP,"qty",selP.qty+1)} style={{flex:1,padding:"9px",borderRadius:7,
            background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,fontSize:12,fontWeight:600,cursor:"pointer"}}>+1 Stock</button>
          <button onClick={()=>edit(selP,"qty",Math.max(0,selP.qty-1))} style={{flex:1,padding:"9px",borderRadius:7,
            background:C.rBg,border:"1px solid "+C.r+"30",color:C.r,fontSize:12,fontWeight:600,cursor:"pointer"}}>−1 Stock</button>
        </div>
        <button style={{width:"100%",marginTop:8,padding:"10px",borderRadius:8,background:C.p,
          border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>Create Purchase Order</button>
      </>}
    </Drawer>
  </div>;
}
function InvPurchaseOrders({mob}){
  const D=useData();
  const[pos,setPos]=useState(D.purchaseOrders);
  const receive=id=>setPos(p=>p.map(x=>x.id===id?{...x,status:"received"}:x));
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
      <div style={{fontSize:13,color:C.sec}}>{pos.filter(p=>p.status==="sent").length} open · {pos.filter(p=>p.status==="received").length} received</div>
      <button style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}><Ic n="ti-plus" size={13} style={{color:"#fff"}}/>New Purchase Order</button>
    </div>
    {pos.map(po=>{const total=po.items.reduce((s,it)=>s+it.qty*it.cost,0);return(
      <Card key={po.id} style={{marginBottom:12}}>
        <div style={{padding:"12px 18px",borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
          <div><span style={{fontSize:13,fontWeight:800,color:C.p,fontFamily:"monospace"}}>{po.id}</span><span style={{fontSize:12,color:C.text,fontWeight:600,marginLeft:10}}>{po.supplier}</span><div style={{fontSize:10,color:C.sec,marginTop:2}}>Ordered {po.date} · Expected {po.expected}</div></div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <span style={{fontSize:15,fontWeight:800,color:C.text}}>R{total.toLocaleString()}</span>
            <span style={{fontSize:9,fontWeight:700,padding:"3px 10px",borderRadius:12,background:po.status==="received"?C.gBg:C.aBg,color:po.status==="received"?"#276749":"#92400e",textTransform:"uppercase"}}>{po.status}</span>
            {po.status==="sent"&&<button onClick={()=>receive(po.id)} style={{padding:"6px 14px",borderRadius:7,background:C.g,border:"none",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer"}}>Receive Stock</button>}
          </div>
        </div>
        {po.items.map((it,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 18px",borderBottom:i<po.items.length-1?"1px solid "+C.border:"none",fontSize:12}}>
          <span style={{color:C.text}}>{it.name}</span><span style={{color:C.sec}}>{it.qty} × R{it.cost} = <strong style={{color:C.text}}>R{(it.qty*it.cost).toLocaleString()}</strong></span>
        </div>)}
      </Card>
    );})}
  </div>;
}
function InvSuppliers({mob}){
  const D=useData();
  const totalOwed=D.suppliers.reduce((s,x)=>s+x.owed,0);
  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(3,1fr)",gap:mob?10:14,marginBottom:18}}>
      <KPI mob={mob} label="Suppliers" value={D.suppliers.length} color={C.p} icon="ti-truck"/>
      <KPI mob={mob} label="Total Owed" value={"R"+totalOwed.toLocaleString()} sub="Accounts payable" color={C.r} icon="ti-file-invoice"/>
      <KPI mob={mob} label="On Terms" value={D.suppliers.filter(s=>s.terms!=="COD").length} sub="Credit accounts" color={C.v} icon="ti-calendar-due"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:14}}>
      {D.suppliers.map(s=><Card key={s.id}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontSize:14,fontWeight:700,color:C.text}}>{s.name}</div><div style={{fontSize:11,color:C.sec,marginTop:2}}>{s.contact}</div></div>
          {s.owed>0?<div style={{textAlign:"right"}}><div style={{fontSize:14,fontWeight:800,color:C.r}}>R{Number(s.owed||0).toLocaleString()}</div><div style={{fontSize:9,color:C.sec}}>owed</div></div>:<span style={{fontSize:9,fontWeight:700,padding:"3px 10px",borderRadius:12,background:C.gBg,color:"#276749"}}>SETTLED</span>}
        </div>
        <div style={{padding:"10px 18px",display:"flex",justifyContent:"space-between",fontSize:11,color:C.sec}}>
          <span>{s.phone}</span><span>Terms: <strong style={{color:C.text}}>{s.terms}</strong></span><span>{s.products} products</span>
        </div>
      </Card>)}
    </div>
  </div>;
}
function InvAdjustments({mob}){
  const D=useData();
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
      <div style={{fontSize:13,color:C.sec}}>Stock movements outside of sales & purchases</div>
      <button style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}><Ic n="ti-plus" size={13} style={{color:"#fff"}}/>New Adjustment</button>
    </div>
    <Card>{D.adjustments.map((a,i)=><div key={a.id} style={{display:"flex",gap:12,alignItems:"center",padding:"12px 18px",borderTop:i>0?"1px solid "+C.border:"none"}}>
      <div style={{width:40,height:40,borderRadius:9,background:(a.qty<0?C.r:C.g)+"15",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n={a.qty<0?"ti-arrow-down":"ti-arrow-up"} size={16} style={{color:a.qty<0?C.r:C.g}}/></div>
      <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:C.text}}>{a.product}</div><div style={{fontSize:11,color:C.sec}}>{a.reason} · {a.by}</div></div>
      <div style={{textAlign:"right"}}><div style={{fontSize:14,fontWeight:800,color:a.qty<0?C.r:C.g}}>{a.qty>0?"+":""}{a.qty}</div><div style={{fontSize:10,color:C.mut}}>{a.date.slice(5)}</div></div>
    </div>)}</Card>
  </div>;
}

/* ═══════════════════════ WAVE ACCOUNTING EXTRA PAGES ═══════════════════════ */
function AccEstimates({mob}){
  const D=useData();
  const[ests,setEsts]=useState(D.estimates);
  const sc={sent:[C.pBg,C.p],accepted:[C.gBg,"#276749"],declined:[C.rBg,C.r]};
  const convert=id=>setEsts(p=>p.map(e=>e.id===id?{...e,status:"accepted"}:e));
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
      <div style={{fontSize:13,color:C.sec}}>Quotes & estimates — convert accepted quotes to invoices</div>
      <button style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}><Ic n="ti-plus" size={13} style={{color:"#fff"}}/>New Estimate</button>
    </div>
    <Card>{ests.map((e,i)=>{const total=e.items.reduce((s,it)=>s+it.rate,0);const s=sc[e.status];return(
      <div key={e.id} style={{display:"flex",gap:12,alignItems:"center",padding:"13px 18px",borderTop:i>0?"1px solid "+C.border:"none",flexWrap:mob?"wrap":"nowrap"}}>
        <Av i={e.av} size={34}/>
        <div style={{flex:1,minWidth:0}}><div style={{fontSize:13,fontWeight:700,color:C.text}}>{e.client}</div><div style={{fontSize:11,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{e.items[0].desc}</div><div style={{fontSize:10,color:C.mut,marginTop:1}}>{e.id} · Expires {e.expires}</div></div>
        <div style={{fontSize:15,fontWeight:800,color:C.text}}>R{total.toLocaleString()}</div>
        <span style={{fontSize:9,fontWeight:700,padding:"3px 10px",borderRadius:12,background:s[0],color:s[1],textTransform:"uppercase"}}>{e.status}</span>
        {e.status==="sent"&&<button onClick={()=>convert(e.id)} style={{padding:"6px 12px",borderRadius:7,background:C.g,border:"none",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>Mark Accepted</button>}
        {e.status==="accepted"&&<button style={{padding:"6px 12px",borderRadius:7,background:C.p,border:"none",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>→ Invoice</button>}
      </div>
    );})}</Card>
  </div>;
}
function AccBills({mob}){
  const D=useData();
  const [bills,setBills]=useState(D.bills);
  useEffect(()=>{setBills(D.bills)},[D.bills]);
  const [search,setSearch]=useState("");
  const [filter,setFilter]=useState("All");
  const shown=bills.filter(b=>
    (filter==="All"||b.status===filter.toLowerCase())&&
    b.vendor.toLowerCase().includes(search.toLowerCase()));
  const owing=bills.filter(b=>b.status!=="paid").reduce((s,b)=>s+Number(b.amount),0);
  const overdue=bills.filter(b=>b.status==="overdue").reduce((s,b)=>s+Number(b.amount),0);
  const edit=(row,key,val)=>setBills(bs=>bs.map(b=>b.id===row.id?{...b,[key]:val}:b));
  const pay=b=>setBills(bs=>bs.map(x=>x.id===b.id?{...x,status:"paid"}:x));
  const cols=[
    {key:"id",label:"Bill #",width:"110px",render:b=><span style={{fontFamily:"monospace",fontSize:10,color:C.sec}}>{b.id}</span>},
    {key:"vendor",label:"Vendor",width:"1.6fr",primary:true,editable:true},
    {key:"cat",label:"Category",width:"120px",muted:true},
    {key:"due",label:"Due",width:"110px",muted:true},
    {key:"amount",label:"Amount",width:"120px",align:"right",editable:true,type:"number",prefix:"R"},
    {key:"status",label:"Status",width:"100px",render:b=><Tag label={b.status}/>},
    {key:"act",label:"",width:"80px",sortable:false,render:b=>b.status!=="paid"
      ? <button onClick={e=>{e.stopPropagation();pay(b);}} style={{padding:"5px 12px",borderRadius:7,
          background:C.p,border:"none",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer"}}>Pay</button>
      : <span style={{fontSize:11,color:C.g,fontWeight:600}}>✓ Paid</span>},
  ];
  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(3,1fr)",gap:mob?10:14,marginBottom:18}}>
      <KPI mob={mob} label="Total Owing" value={"R"+owing.toLocaleString()} sub="Accounts payable" color={C.a} icon="ti-file-invoice"/>
      <KPI mob={mob} label="Overdue" value={"R"+overdue.toLocaleString()} color={overdue?C.r:C.g} icon="ti-alert-circle"/>
      <KPI mob={mob} label="Paid" value={"R"+bills.filter(b=>b.status==="paid").reduce((s,b)=>s+Number(b.amount),0).toLocaleString()} color={C.g} icon="ti-circle-check"/>
    </div>
    <Toolbar search={search} setSearch={setSearch} filters={["All","Pending","Overdue","Paid"]}
      active={filter} setActive={setFilter} action="New Bill" placeholder="Search vendors…"/>
    <Card><DataTable columns={cols} rows={shown} mob={mob} onEdit={edit} emptyText="No bills recorded"/></Card>
  </div>;
}
function AccAgedAR({mob}){
  const D=useData();
  const t=c=>D.agedAR.reduce((s,r)=>s+r[c],0);
  const grand=t("current")+t("d30")+t("d60")+t("d90");
  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(4,1fr)",gap:mob?10:14,marginBottom:18}}>
      <KPI mob={mob} label="Current" value={"R"+t("current").toLocaleString()} color={C.g} icon="ti-circle-check"/>
      <KPI mob={mob} label="1–30 Days" value={"R"+t("d30").toLocaleString()} color={C.a} icon="ti-clock"/>
      <KPI mob={mob} label="31–60 Days" value={"R"+t("d60").toLocaleString()} color={C.o} icon="ti-alert-triangle"/>
      <KPI mob={mob} label="60+ Days" value={"R"+t("d90").toLocaleString()} color={C.r} icon="ti-alert-circle"/>
    </div>
    <Card><CardHead title="Aged Receivables" sub={"Total outstanding: R"+grand.toLocaleString()}/>
      {!mob&&<div style={{display:"grid",gridTemplateColumns:"1fr 100px 100px 100px 100px 100px",gap:8,padding:"8px 18px",background:C.s2,borderBottom:"1px solid "+C.border}}>
        {["Client","Current","1–30","31–60","60+","Total"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,color:C.sec,textTransform:"uppercase",letterSpacing:.4,textAlign:h==="Client"?"left":"right"}}>{h}</div>)}
      </div>}
      {D.agedAR.map((r,i)=>{const tot=r.current+r.d30+r.d60+r.d90;return mob?(
        <div key={i} style={{padding:"11px 16px",borderTop:i>0?"1px solid "+C.border:"none",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",gap:10,alignItems:"center"}}><Av i={r.av} size={30}/><div><div style={{fontSize:12,fontWeight:700,color:C.text}}>{r.client}</div><div style={{fontSize:10,color:r.d60>0||r.d90>0?C.r:C.sec}}>{r.d60>0||r.d90>0?"⚠ Overdue 30+ days":"Within terms"}</div></div></div>
          <div style={{fontSize:14,fontWeight:800,color:C.text}}>R{tot.toLocaleString()}</div>
        </div>
      ):(
        <div key={i} style={{display:"grid",gridTemplateColumns:"1fr 100px 100px 100px 100px 100px",gap:8,padding:"11px 18px",borderTop:i>0?"1px solid "+C.border:"none",alignItems:"center"}}>
          <div style={{display:"flex",gap:10,alignItems:"center"}}><Av i={r.av} size={28}/><span style={{fontSize:12,fontWeight:600,color:C.text}}>{r.client}</span></div>
          {["current","d30","d60","d90"].map(c=><div key={c} style={{fontSize:12,textAlign:"right",fontWeight:r[c]>0?700:400,color:r[c]===0?C.mut:c==="current"?C.g:c==="d30"?C.a:C.r}}>{r[c]>0?"R"+r[c].toLocaleString():"—"}</div>)}
          <div style={{fontSize:13,fontWeight:800,textAlign:"right",color:C.text}}>R{tot.toLocaleString()}</div>
        </div>
      );})}
    </Card>
  </div>;
}
function AccCashFlow({mob}){
  const may=CASHFLOW[CASHFLOW.length-1];
  const net=may.operating+may.investing+may.financing;
  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(4,1fr)",gap:mob?10:14,marginBottom:18}}>
      <KPI mob={mob} label="Operating" value={"R"+Number(may.operating||0).toLocaleString()} sub="Cash from operations" color={C.g} icon="ti-trending-up"/>
      <KPI mob={mob} label="Investing" value={"R"+Number(may.investing||0).toLocaleString()} sub="Equipment purchases" color={C.v} icon="ti-building"/>
      <KPI mob={mob} label="Financing" value={"R"+Number(may.financing||0).toLocaleString()} sub="Loan repayments" color={C.a} icon="ti-building-bank"/>
      <KPI mob={mob} label="Net Cash Flow" value={"R"+net.toLocaleString()} color={net>0?C.g:C.r} icon="ti-cash"/>
    </div>
    <Card><CardHead title="Cash Flow Statement" sub="Monthly — Jan to May 2026"/>
      <div style={{padding:"14px 20px 8px"}}>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={CASHFLOW} margin={{top:4,right:4,bottom:0,left:-14}}>
            <XAxis dataKey="m" tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fill:C.mut,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>"R"+Math.round(v/1000)+"k"}/>
            <Tooltip content={<CT/>}/>
            <Bar dataKey="operating" name="Operating" fill={C.g} radius={[3,3,0,0]}/>
            <Bar dataKey="investing" name="Investing" fill={C.v} radius={[3,3,0,0]}/>
            <Bar dataKey="financing" name="Financing" fill={C.a} radius={[3,3,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{padding:"0 20px 16px"}}>
        {[["Cash from Operating Activities","R"+Number(may.operating||0).toLocaleString(),C.g],["Cash used in Investing Activities","R"+Number(may.investing||0).toLocaleString(),C.v],["Cash used in Financing Activities","R"+Number(may.financing||0).toLocaleString(),C.a]].map((it,i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"8px 0",borderBottom:"1px solid "+C.border}}><span style={{color:C.sec}}>{it[0]}</span><span style={{fontWeight:700,color:it[2]}}>{it[1]}</span></div>
        ))}
        <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0 0",fontSize:14}}><span style={{fontWeight:800,color:C.text}}>Net Increase in Cash — May</span><span style={{fontWeight:900,color:net>0?C.g:C.r}}>R{net.toLocaleString()}</span></div>
      </div>
    </Card>
  </div>;
}

/* ═══════════════════════ ACUITY EXTRA PAGES ═══════════════════════ */
function SchPackages({mob}){
  const D=useData();
  const revenue=D.packages.reduce((s,p)=>s+p.price*p.sold,0);
  const icons={membership:"ti-crown",package:"ti-gift",voucher:"ti-ticket"};
  return <div>
    <div style={{display:"grid",gridTemplateColumns:mob?"repeat(2,1fr)":"repeat(3,1fr)",gap:mob?10:14,marginBottom:18}}>
      <KPI mob={mob} label="Package Revenue" value={"R"+revenue.toLocaleString()} sub="All time" color={C.p} icon="ti-gift"/>
      <KPI mob={mob} label="Active Members" value={D.packages.find(p=>p.type==="membership")?.active||0} sub="Monthly recurring" color={C.g} icon="ti-crown"/>
      <KPI mob={mob} label="Unredeemed Vouchers" value={D.packages.find(p=>p.type==="voucher")?.active||0} sub="Outstanding liability" color={C.a} icon="ti-ticket"/>
    </div>
    <div style={{display:"flex",justifyContent:"flex-end",marginBottom:12}}>
      <button style={{display:"flex",alignItems:"center",gap:6,padding:"8px 16px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 6px "+C.p+"40"}}><Ic n="ti-plus" size={13} style={{color:"#fff"}}/>New Package</button>
    </div>
    <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:14}}>
      {D.packages.map(p=><Card key={p.id}>
        <div style={{padding:"14px 18px",borderBottom:"1px solid "+C.border,display:"flex",gap:12,alignItems:"center"}}>
          <div style={{width:40,height:40,borderRadius:10,background:C.pBg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n={icons[p.type]} size={18} style={{color:C.p}}/></div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:C.text}}>{p.name}</div><div style={{fontSize:11,color:C.sec,marginTop:1}}>{p.includes}</div></div>
          <div style={{fontSize:16,fontWeight:800,color:C.p}}>R{Number(p.price||0).toLocaleString()}</div>
        </div>
        <div style={{padding:"10px 18px",display:"flex",gap:24}}>
          <div><div style={{fontSize:16,fontWeight:800,color:C.text}}>{p.sold}</div><div style={{fontSize:9,color:C.sec,textTransform:"uppercase"}}>Sold</div></div>
          <div><div style={{fontSize:16,fontWeight:800,color:C.g}}>{p.active}</div><div style={{fontSize:9,color:C.sec,textTransform:"uppercase"}}>Active</div></div>
          <div><div style={{fontSize:16,fontWeight:800,color:C.v}}>R{(p.price*p.sold).toLocaleString()}</div><div style={{fontSize:9,color:C.sec,textTransform:"uppercase"}}>Revenue</div></div>
        </div>
      </Card>)}
    </div>
  </div>;
}
function SchWaitlist({mob}){
  const D=useData();
  const[list,setList]=useState(D.waitlist);
  const notify=id=>setList(p=>p.filter(w=>w.id!==id));
  return <div>
    <div style={{background:C.pBg,border:"1px solid "+C.p+"30",borderRadius:9,padding:"11px 14px",marginBottom:14,fontSize:12,color:C.p,display:"flex",alignItems:"center",gap:8}}><Ic n="ti-bell" size={14} style={{color:C.p}}/>When a matching slot opens (cancellation or new availability), clients are notified automatically via WhatsApp in priority order.</div>
    <Card><CardHead title="Waitlist" sub={list.length+" waiting"}/>
      {list.length===0&&<div style={{padding:"24px 18px",textAlign:"center",fontSize:13,color:C.sec}}>Waitlist is empty 🎉</div>}
      {list.map((w,i)=><div key={w.id} style={{display:"flex",gap:12,alignItems:"center",padding:"13px 18px",borderTop:i>0?"1px solid "+C.border:"none",flexWrap:mob?"wrap":"nowrap"}}>
        <div style={{width:24,height:24,borderRadius:"50%",background:C.s2,border:"1px solid "+C.border,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:C.sec,flexShrink:0}}>{i+1}</div>
        <Av i={w.av} size={34}/>
        <div style={{flex:1,minWidth:0}}><div style={{fontSize:13,fontWeight:700,color:C.text}}>{w.client}</div><div style={{fontSize:11,color:C.sec}}>{w.service} · Prefers {w.pref}</div><div style={{fontSize:10,color:C.mut,marginTop:1}}>Available: {w.dates} · Added {w.added}</div></div>
        <button onClick={()=>notify(w.id)} style={{padding:"7px 14px",borderRadius:7,background:C.g,border:"none",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>Offer Slot</button>
        <button style={{padding:"7px 10px",borderRadius:7,background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:11,cursor:"pointer"}}><Ic n="ti-x" size={12} style={{color:C.sec}}/></button>
      </div>)}
    </Card>
  </div>;
}

const INVENTORY_NAV=[
  {id:"inv-products",icon:"ti-package",label:"Products & Stock"},
  {id:"inv-pos",icon:"ti-truck-delivery",label:"Purchase Orders"},
  {id:"inv-suppliers",icon:"ti-building-warehouse",label:"Suppliers"},
  {id:"inv-adjustments",icon:"ti-adjustments",label:"Stock Adjustments"},
];

const PLATFORM_NAV=[
  {id:"dashboard",icon:"ti-layout-dashboard",label:"Dashboard"},
  {id:"bookings",icon:"ti-calendar-event",label:"Bookings"},
  {id:"clients",icon:"ti-users",label:"Clients"},
  {id:"payments",icon:"ti-credit-card",label:"Payments"},
  {id:"invoices",icon:"ti-file-invoice",label:"Invoices"},
  {id:"whatsapp",icon:"ti-brand-whatsapp",label:"WhatsApp",badge:2},
  {id:"marketing",icon:"ti-speakerphone",label:"Marketing"},
];
const ACCOUNTING_NAV=[
  {id:"acc-overview",icon:"ti-layout-dashboard",label:"Overview"},
  {id:"acc-accounts",icon:"ti-list",label:"Chart of Accounts"},
  {id:"acc-journal",icon:"ti-notebook",label:"Journal"},
  {id:"acc-reconcile",icon:"ti-scale",label:"Reconciliation"},
  {id:"acc-pl",icon:"ti-chart-line",label:"Income Statement"},
  {id:"acc-bs",icon:"ti-report",label:"Balance Sheet"},
  {id:"acc-trial",icon:"ti-table",label:"Trial Balance"},
  {id:"acc-stmt",icon:"ti-file-text",label:"Client Statement"},
  {id:"acc-vat",icon:"ti-receipt-tax",label:"VAT Report"},
  {id:"acc-estimates",icon:"ti-file-description",label:"Estimates"},
  {id:"acc-bills",icon:"ti-receipt-2",label:"Bills (Payables)"},
  {id:"acc-aged",icon:"ti-hourglass",label:"Aged Receivables"},
  {id:"acc-cashflow",icon:"ti-wave-saw-tool",label:"Cash Flow"},
  {id:"acc-daily",icon:"ti-clipboard-list",label:"Daily Activity"},
  {id:"acc-enquiries",icon:"ti-message-dots",label:"Enquiries"},
];
const SCHEDULING_NAV=[
  {id:"sch-calendar",icon:"ti-calendar",label:"Calendar"},
  {id:"sch-appointments",icon:"ti-calendar-event",label:"Appointments"},
  {id:"sch-services",icon:"ti-scissors",label:"Services"},
  {id:"sch-staff",icon:"ti-users",label:"Staff & Hours"},
  {id:"sch-pricing",icon:"ti-currency-dollar",label:"Therapist Pricing"},
  {id:"sch-settings",icon:"ti-settings",label:"Settings"},
  {id:"sch-portal",icon:"ti-user-circle",label:"Client Portal"},
  {id:"sch-packages",icon:"ti-gift",label:"Packages & Vouchers"},
  {id:"sch-waitlist",icon:"ti-list-numbers",label:"Waitlist"},
];
const MODULES=[
  {id:"platform",icon:"ti-building-store",label:"Platform"},
  {id:"accounting",icon:"ti-chart-line",label:"Accounting"},
  {id:"scheduling",icon:"ti-calendar",label:"Scheduling"},
  {id:"inventory",icon:"ti-package",label:"Inventory"},
];

/* ── scheduling settings page ───────────────────────────────────────────── */
function PageSchSettings(){
  const[s,setS]=useState({bookMin:60,bookMax:90,cancel:24,email:true,wa:true,r24:true,r2:true,deposit:true});
  const upd=(k,v)=>setS(p=>({...p,[k]:v}));
  const Toggle=({k})=><div onClick={()=>upd(k,!s[k])} style={{width:36,height:18,borderRadius:9,background:s[k]?C.p:C.mut,cursor:"pointer",position:"relative",flexShrink:0}}><div style={{position:"absolute",top:2,left:s[k]?18:2,width:14,height:14,borderRadius:"50%",background:"#fff",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"}}/></div>;
  const Row=({label,sub,children})=><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 18px",borderBottom:"1px solid "+C.border}}><div><div style={{fontSize:13,color:C.text}}>{label}</div>{sub&&<div style={{fontSize:10,color:C.sec,marginTop:1}}>{sub}</div>}</div>{children}</div>;
  return <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
    <Card><CardHead title="Booking Rules"/>
      <Row label="Min advance notice" sub="Hours before slot"><input type="number" value={s.bookMin} onChange={e=>upd("bookMin",e.target.value)} style={{width:54,padding:"5px 8px",borderRadius:6,border:"1px solid "+C.border,fontSize:12,outline:"none",textAlign:"center"}}/></Row>
      <Row label="Cancellation window" sub="Free cancellation before"><input type="number" value={s.cancel} onChange={e=>upd("cancel",e.target.value)} style={{width:54,padding:"5px 8px",borderRadius:6,border:"1px solid "+C.border,fontSize:12,outline:"none",textAlign:"center"}}/></Row>
      <Row label="Require deposit"><Toggle k="deposit"/></Row>
    </Card>
    <Card><CardHead title="Notifications"/>
      <Row label="Booking confirmation — Email"><Toggle k="email"/></Row>
      <Row label="Booking confirmation — WhatsApp"><Toggle k="wa"/></Row>
      <Row label="24-hour reminder"><Toggle k="r24"/></Row>
      <Row label="2-hour reminder"><Toggle k="r2"/></Row>
    </Card>
  </div>;
}

/* ── client portal stub ─────────────────────────────────────────────────── */
function PageClientPortal({setShowBookingPage}){
  const D=useData();
  return <div>
    <div style={{background:C.nav,borderRadius:12,padding:"22px 26px",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div><div style={{fontSize:10,color:C.navT,marginBottom:3,textTransform:"uppercase",letterSpacing:.5}}>Welcome back</div><div style={{fontSize:22,fontWeight:800,color:"#fff"}}>Thandi Nkosi</div><div style={{fontSize:12,color:C.navT,marginTop:3}}>thandi.n@gmail.com · 28 visits · Member since Jan 2024</div></div>
      <button onClick={()=>setShowBookingPage(true)} style={{display:"flex",alignItems:"center",gap:6,padding:"11px 20px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",boxShadow:"0 3px 8px "+C.p+"50"}}><Ic n="ti-calendar-plus" size={15} style={{color:"#fff"}}/>Book Appointment</button>
    </div>
    <div style={{display:"flex",gap:14}}>
      <Card style={{flex:1}}><CardHead title="Upcoming Appointments"/>
        {D.appts.filter(a=>a.status==="confirmed"||a.status==="tentative").slice(0,4).map((a,i)=>{const svc=D.services.find(s=>s.id===a.serviceId)||{};const st=D.staff.find(s=>s.id===a.staffId)||{};return <div key={a.id} style={{display:"flex",gap:12,alignItems:"center",padding:"12px 18px",borderTop:i>0?"1px solid "+C.border:"none"}}>
          <div style={{width:44,height:44,borderRadius:9,background:(st.color||C.p)+"20",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0}}><div style={{fontSize:9,fontWeight:700,color:st.color||C.p,textTransform:"uppercase"}}>{a.day.split(" ")[0]}</div><div style={{fontSize:17,fontWeight:900,color:st.color||C.p,lineHeight:1}}>{a.day.split(" ")[1]}</div></div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:C.text}}>{svc.name}</div><div style={{fontSize:11,color:C.sec}}>{minToTime(a.start)} · {st.name}</div></div>
          <div style={{fontSize:13,fontWeight:700,color:C.text}}>R{a.amount}</div>
          <div style={{display:"flex",gap:6}}><button style={{padding:"6px 12px",borderRadius:7,background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:11,cursor:"pointer"}}>Reschedule</button>{!a.paid&&<button style={{padding:"6px 12px",borderRadius:7,background:C.p,border:"none",color:"#fff",fontSize:11,cursor:"pointer",fontWeight:700}}>Pay</button>}</div>
        </div>})}
      </Card>
    </div>
  </div>;
}

/* ═══════════════════════════════════════════════════════════════════════════
   UNIFIED APP SHELL — Platform | Accounting | Scheduling
═══════════════════════════════════════════════════════════════════════════ */
export default function App(){
  const D=useData();
  useTabler();
  const w=useW();
  const mob=w<640,hasSidebar=w>=900;
  const[module,setModule]=useState("platform");
  const[section,setSection]=useState("dashboard");
  const[role,setRole]=useState("business");
  const[showBookingPage,setShowBookingPage]=useState(false);
  const[appts,setAppts]=useState(D.appts);
  const[showNewAppt,setShowNewAppt]=useState(false);
  const[newSlot,setNewSlot]=useState({day:null,min:null});

  function switchModule(mod){
    setModule(mod);
    if(mod==="platform")setSection("dashboard");
    if(mod==="accounting")setSection("acc-overview");
    if(mod==="scheduling")setSection("sch-calendar");
    if(mod==="inventory")setSection("inv-products");
  }

  const currentNav=module==="platform"?PLATFORM_NAV:module==="accounting"?ACCOUNTING_NAV:module==="inventory"?INVENTORY_NAV:SCHEDULING_NAV;
  const curItem=currentNav.find(n=>n.id===section)||currentNav[0];

  if(showBookingPage)return <BookingPage onClose={()=>setShowBookingPage(false)}/>;
  if(showNewAppt)return <ModalNewAppt day={newSlot.day} startMin={newSlot.min} onClose={()=>{setShowNewAppt(false);setNewSlot({day:null,min:null});}} onAdd={a=>{setAppts(p=>[...p,a]);setShowNewAppt(false);setNewSlot({day:null,min:null});}}/>;

  function renderPage(){
    /* Platform */
    if(section==="dashboard"&&role==="business")return <PageDashBiz setSection={setSection} setBookingPage={setShowBookingPage} mob={mob}/>;
    if(section==="dashboard"&&role==="platform")return <PageDashPlatform/>;
    if(section==="bookings")return <PageAppointments appts={appts} setAppts={setAppts} onNew={()=>setShowNewAppt(true)}/>;
    if(section==="clients")return <PageClients/>;
    if(section==="payments")return <PagePayments/>;
    if(section==="invoices")return <PageInvoices/>;
    if(section==="whatsapp")return <PageWhatsApp/>;
    if(section==="marketing")return <PageMarketing/>;
    if(section==="import")return <PageImport mob={mob}/>;
    /* Accounting */
    if(section==="acc-overview")return <AccOverview/>;
    if(section==="acc-accounts")return <AccAccounts/>;
    if(section==="acc-journal")return <AccJournal/>;
    if(section==="acc-reconcile")return <AccReconcile/>;
    if(section==="acc-pl")return <AccPL/>;
    if(section==="acc-bs")return <AccBS/>;
    if(section==="acc-trial")return <AccTrial/>;
    if(section==="acc-stmt")return <AccStatement/>;
    if(section==="acc-vat")return <AccVAT/>;
    /* Scheduling */
    if(section==="sch-calendar")return <PageCalendar appts={appts} setAppts={setAppts} showNewAppt={showNewAppt} setShowNewAppt={setShowNewAppt} setNewSlot={setNewSlot}/>;
    if(section==="sch-appointments")return <PageAppointments appts={appts} setAppts={setAppts} onNew={()=>setShowNewAppt(true)}/>;
    if(section==="sch-services")return <PageServices/>;
    if(section==="sch-pricing")return <PageStaffPricing mob={mob}/>;
    if(section==="sch-staff")return <PageStaff/>;
    if(section==="sch-settings")return <PageSchSettings/>;
    if(section==="sch-portal")return <PageClientPortal setShowBookingPage={setShowBookingPage}/>;
    if(section==="sch-packages")return <SchPackages mob={mob}/>;
    if(section==="sch-waitlist")return <SchWaitlist mob={mob}/>;
    /* Accounting extras (Wave parity) */
    if(section==="acc-estimates")return <AccEstimates mob={mob}/>;
    if(section==="acc-bills")return <AccBills mob={mob}/>;
    if(section==="acc-aged")return <AccAgedAR mob={mob}/>;
    if(section==="acc-cashflow")return <AccCashFlow mob={mob}/>;
    if(section==="acc-daily")return <PageDailyActivity mob={mob}/>;
    if(section==="acc-enquiries")return <PageEnquiries mob={mob}/>;
    /* Inventory (Sage parity) */
    if(section==="inv-products")return <InvProducts mob={mob}/>;
    if(section==="inv-pos")return <InvPurchaseOrders mob={mob}/>;
    if(section==="inv-suppliers")return <InvSuppliers mob={mob}/>;
    if(section==="inv-adjustments")return <InvAdjustments mob={mob}/>;
    return null;
  }

  return(
    <div style={{display:"flex",minHeight:"100vh",background:C.bg,fontFamily:"'Inter','Segoe UI',sans-serif",color:C.text}}>
      {hasSidebar&&(
        <div style={{width:224,flexShrink:0}}>
          <div style={{position:"sticky",top:0,height:"100vh",background:C.nav,display:"flex",flexDirection:"column",overflow:"hidden"}}>
            {/* Logo */}
            <div style={{padding:"18px 16px 14px",borderBottom:"1px solid "+C.navB}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <div style={{width:34,height:34,borderRadius:9,background:"linear-gradient(135deg,#ec4899,#f472b6)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><span style={{color:"#fff",fontWeight:900,fontSize:17}}>F</span></div>
                <div><div style={{fontWeight:800,fontSize:15,color:"#fff"}}>FlowDesk</div><div style={{fontSize:9,color:C.navT}}>Glow Beauty Studio</div></div>
              </div>
              {/* Module switcher */}
              <div style={{background:"rgba(255,255,255,0.07)",borderRadius:8,padding:3}}>
                {MODULES.map(m=><button key={m.id} onClick={()=>switchModule(m.id)} style={{display:"flex",alignItems:"center",gap:7,width:"100%",padding:"8px 10px",borderRadius:6,border:"none",background:module===m.id?"rgba(236,72,153,0.2)":"transparent",color:module===m.id?C.navA:C.navT,fontSize:11,fontWeight:module===m.id?700:400,cursor:"pointer",marginBottom:2}}><Ic n={m.icon} size={13} style={{color:module===m.id?C.navA:C.navT,flexShrink:0}}/>{m.label}</button>)}
              </div>
            </div>
            {/* Business/Platform toggle (Platform module only) */}
            {module==="platform"&&(
              <div style={{padding:"10px 14px",borderBottom:"1px solid "+C.navB}}>
                <div style={{background:"rgba(255,255,255,0.07)",borderRadius:7,padding:3,display:"flex"}}>
                  {[["business","Business"],["platform","Platform"]].map(it=><button key={it[0]} onClick={()=>{setRole(it[0]);setSection("dashboard");}} style={{flex:1,padding:"6px 4px",borderRadius:5,border:"none",background:role===it[0]?C.p:"transparent",color:role===it[0]?"#fff":C.navT,fontSize:10,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:3}}>
                    {it[0]==="platform"&&<Ic n="ti-crown" size={9} style={{color:role===it[0]?"#fff":C.navT}}/>}{it[1]}
                  </button>)}
                </div>
              </div>
            )}
            {/* Nav items */}
            <nav style={{flex:1,padding:"10px 10px",display:"flex",flexDirection:"column",gap:2,overflowY:"auto"}}>
              {currentNav.map(item=>{const act=section===item.id;return(
                <button key={item.id} onClick={()=>setSection(item.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:8,border:"none",background:act?"rgba(236,72,153,0.15)":"transparent",color:act?C.navA:C.navT,fontSize:12,fontWeight:act?600:400,cursor:"pointer",textAlign:"left",transition:"all 0.15s"}}>
                  <Ic n={item.icon} size={14} style={{color:act?C.navA:C.navT,flexShrink:0}}/>
                  <span style={{flex:1}}>{item.label}</span>
                  {item.badge&&<span style={{background:C.p,color:"#fff",fontSize:9,fontWeight:800,padding:"2px 6px",borderRadius:10}}>{item.badge}</span>}
                </button>
              );})}
            </nav>
            {/* Client booking button */}
            <div style={{padding:"10px 10px",borderTop:"1px solid "+C.navB}}>
              <button onClick={()=>setShowBookingPage(true)} style={{width:"100%",display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderRadius:8,background:C.p,border:"none",color:"#fff",fontSize:11,fontWeight:600,cursor:"pointer",boxShadow:"0 2px 8px "+C.p+"50",justifyContent:"center"}}><Ic n="ti-calendar-plus" size={14} style={{color:"#fff"}}/>Client Booking Page</button>
            </div>
            <div style={{padding:"10px 14px",borderTop:"1px solid "+C.navB,display:"flex",alignItems:"center",gap:8}}>
              <Av i="AO" size={28}/>
              <div style={{minWidth:0}}><div style={{fontSize:11,fontWeight:600,color:"#e2eaf4",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>Ayasha Owner</div><div style={{fontSize:9,color:C.navT}}>Business Owner</div></div>
              <Ic n="ti-settings" size={13} style={{color:C.navT,marginLeft:"auto",cursor:"pointer"}}/>
            </div>
          </div>
        </div>
      )}

      <div style={{flex:1,minWidth:0}}>
        {/* Top bar */}
        <div style={{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,0.94)",backdropFilter:"blur(12px)",borderBottom:"1px solid "+C.border,padding:"0 "+(mob?"14px":"28px"),display:"flex",alignItems:"center",height:mob?50:54,gap:10,boxShadow:C.sh}}>
          {!hasSidebar&&<div style={{width:28,height:28,borderRadius:7,background:"linear-gradient(135deg,#ec4899,#f472b6)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:900,fontSize:14}}>F</span></div>}
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:mob?13:15,fontWeight:700,color:C.text}}>{curItem?.label||""}</div>
            {!mob&&<div style={{fontSize:9,color:C.sec,textTransform:"uppercase",letterSpacing:.4}}>Saturday 9 May 2026 · {module} module{module==="platform"?" — "+role+" view":""}</div>}
          </div>
          {!hasSidebar&&<div style={{display:"flex",gap:4}}>{MODULES.map(m=><button key={m.id} onClick={()=>switchModule(m.id)} style={{padding:"5px 8px",borderRadius:6,border:"1px solid "+(module===m.id?C.p:C.border),background:module===m.id?C.pBg:C.s1,color:module===m.id?C.p:C.sec,fontSize:9,fontWeight:module===m.id?700:400,cursor:"pointer"}}><Ic n={m.icon} size={11} style={{color:module===m.id?C.p:C.sec}}/></button>)}</div>}
          {!hasSidebar&&<div style={{display:"flex",gap:4,overflowX:"auto"}}>{currentNav.slice(0,5).map(item=>{const act=section===item.id;return <button key={item.id} onClick={()=>setSection(item.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:1,padding:"5px 8px",border:"none",borderBottom:"2px solid "+(act?C.p:"transparent"),background:"transparent",color:act?C.p:C.sec,fontSize:8,fontWeight:act?700:400,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}><Ic n={item.icon} size={16} style={{color:act?C.p:C.sec}}/>{item.label.split(" ")[0]}</button>})}</div>}
          <div style={{display:"flex",gap:6}}>
            <button style={{width:36,height:36,borderRadius:8,background:"#fff",border:"1px solid "+C.border,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",position:"relative",boxShadow:C.sh}}><Ic n="ti-bell" size={14} style={{color:C.sec}}/><div style={{position:"absolute",top:6,right:6,width:5,height:5,borderRadius:"50%",background:C.r,border:"1.5px solid #fff"}}/></button>
            <div style={{width:36,height:36,borderRadius:8,background:C.pBg,border:"1px solid "+C.p+"40",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:C.p,cursor:"pointer"}}>AO</div>
          </div>
        </div>
        <div style={{padding:mob?"12px":"28px"}}>{renderPage()}</div>
      </div>
    </div>
  );
}

/* demo fallback — declared last so every DEMO_ array exists */
const DEMO_DATA={bookings:DEMO_BOOKINGS,clients:DEMO_CLIENTS,transactions:DEMO_TXNS,businesses:DEMO_BIZZES,conversations:DEMO_INIT_CONVOS,staff:DEMO_STAFF,services:DEMO_SERVICES,appts:DEMO_INIT_APPTS,accounts:DEMO_ACC_ACCOUNTS,journal:DEMO_JOURNAL,bankLines:DEMO_BANK_STMT,bookLedger:DEMO_BOOK_LEDGER,invoices:DEMO_INIT_INVOICES,bookServices:DEMO_BOOK_SERVICES_PUB,bookStaff:DEMO_BOOK_STAFF_PUB,products:DEMO_INIT_PRODUCTS,suppliers:DEMO_SUPPLIERS,purchaseOrders:DEMO_INIT_POS,adjustments:DEMO_STOCK_ADJUSTMENTS,estimates:DEMO_ESTIMATES,bills:DEMO_BILLS,agedAR:DEMO_AGED_AR,packages:DEMO_PACKAGES,waitlist:DEMO_WAITLIST};
