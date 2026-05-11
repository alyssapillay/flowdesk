import { useState, useEffect } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

/* ── load Tabler icons ───────────────────────────────────────────────────── */
function useTabler() {
  useEffect(function() {
    if(document.querySelector("[data-tabler]")) return;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css";
    l.setAttribute("data-tabler","1");
    document.head.appendChild(l);
  },[]);
}

/* ── theme ───────────────────────────────────────────────────────────────── */
const C = {
  bg:     "#f9f4fb",
  s1:     "#ffffff",
  s2:     "#fdf7ff",
  s3:     "#f8f0fb",
  border: "#eddff4",
  borderH:"#d4a8e0",
  p:      "#be185d",
  pBg:    "#fdf2f8",
  pDim:   "#fce7f3",
  pLight: "#fbcfe8",
  v:      "#7c3aed",
  vBg:    "#f5f3ff",
  t:      "#0891b2",
  tBg:    "#ecfeff",
  a:      "#b45309",
  aBg:    "#fffbeb",
  r:      "#dc2626",
  rBg:    "#fef2f2",
  g:      "#16a34a",
  gBg:    "#f0fdf4",
  o:      "#ea580c",
  oBg:    "#fff7ed",
  text:   "#1e1628",
  sec:    "#6d6880",
  mut:    "#d1c4de",
  sh:     "0 1px 4px rgba(190,24,93,0.06),0 1px 2px rgba(0,0,0,0.04)",
  shMd:   "0 4px 12px rgba(190,24,93,0.08),0 2px 6px rgba(0,0,0,0.04)",
};

/* ── responsive ──────────────────────────────────────────────────────────── */
function useW() {
  const [w,setW] = useState(typeof window!=="undefined"?window.innerWidth:900);
  useEffect(function(){
    function fn(){setW(window.innerWidth);}
    window.addEventListener("resize",fn);
    return function(){window.removeEventListener("resize",fn);};
  },[]);
  return w;
}

/* ── data ────────────────────────────────────────────────────────────────── */
const revData=[{d:"1 Apr",r:18400},{d:"8 Apr",r:22100},{d:"15 Apr",r:19800},{d:"22 Apr",r:25300},{d:"29 Apr",r:23100},{d:"6 May",r:28700},{d:"9 May",r:31200}];
const platData=[{m:"Nov",sub:28,com:7},{m:"Dec",sub:35,com:9},{m:"Jan",sub:44,com:11},{m:"Feb",sub:56,com:14},{m:"Mar",sub:68,com:17},{m:"Apr",sub:84,com:20},{m:"May",sub:98,com:24}];
const payMethods=[{name:"Card",value:58,color:"#be185d"},{name:"EFT",value:22,color:"#7c3aed"},{name:"PayLink",value:14,color:"#0891b2"},{name:"Cash",value:6,color:"#b45309"}];
const BOOKINGS=[
  {id:1,time:"09:00",client:"Thandi Nkosi",service:"Full Highlights + Blowdry",staff:"Ayesha K.",dur:120,amount:950,status:"completed",av:"TN",paid:true},
  {id:2,time:"09:30",client:"Sarah Mitchell",service:"Classic Manicure",staff:"Precious M.",dur:45,amount:280,status:"completed",av:"SM",paid:true},
  {id:3,time:"10:00",client:"Priya Pillay",service:"Luxury Facial + Massage",staff:"Lindiwe Z.",dur:90,amount:750,status:"in-progress",av:"PP",paid:false},
  {id:4,time:"11:30",client:"Nomsa Dlamini",service:"Balayage Full",staff:"Ayesha K.",dur:180,amount:1400,status:"confirmed",av:"ND",paid:false},
  {id:5,time:"12:00",client:"Jessica van der Berg",service:"Gel Nails + Art",staff:"Precious M.",dur:60,amount:420,status:"confirmed",av:"JV",paid:false},
  {id:6,time:"13:00",client:"Keitumetse Mokoena",service:"Hair Treatment",staff:"Thabo S.",dur:60,amount:380,status:"confirmed",av:"KM",paid:false},
  {id:7,time:"14:30",client:"Amira Hassan",service:"Lash Extensions",staff:"Lindiwe Z.",dur:90,amount:680,status:"confirmed",av:"AH",paid:false},
  {id:8,time:"16:00",client:"Cara Fourie",service:"Colour + Cut",staff:"Ayesha K.",dur:120,amount:820,status:"cancelled",av:"CF",paid:false},
];
const CLIENTS=[
  {id:1,name:"Thandi Nkosi",email:"thandi.n@gmail.com",phone:"+27 82 456 7890",visits:28,ltv:14200,last:"Today",tags:["VIP","Regular"],status:"active",av:"TN",notes:"Prefers Ayesha only. Allergic to PPD dye. Birthday: 14 Jun.",next:"Today 09:00",joined:"Jan 2024",avg:507},
  {id:2,name:"Sarah Mitchell",email:"sarah.m@icloud.com",phone:"+27 71 234 5678",visits:4,ltv:2100,last:"Today",tags:["New","Nails"],status:"active",av:"SM",notes:"Referred by Thandi. Monthly nail package interest.",next:"Today 09:30",joined:"Apr 2025",avg:525},
  {id:3,name:"Priya Pillay",email:"priya.pillay@workcorp.co.za",phone:"+27 83 987 6543",visits:15,ltv:8900,last:"Today",tags:["Regular","Facial"],status:"active",av:"PP",notes:"Books facials every 3 weeks. Corporate invoice required.",next:"Today 10:00",joined:"Aug 2024",avg:593},
  {id:4,name:"Nomsa Dlamini",email:"nomsa.d@gmail.com",phone:"+27 79 111 2233",visits:9,ltv:5600,last:"1 week ago",tags:["Regular","Hair"],status:"active",av:"ND",notes:"Loves balayage. Send WA reminder 48h before.",next:"Today 11:30",joined:"Nov 2024",avg:622},
  {id:5,name:"Jessica van der Berg",email:"jess.vdb@gmail.com",phone:"+27 82 555 9988",visits:22,ltv:11400,last:"Today",tags:["VIP","Nails"],status:"active",av:"JV",notes:"Gel nails every 3 weeks. Pays upfront.",next:"Today 12:00",joined:"Mar 2024",avg:518},
  {id:6,name:"Keitumetse Mokoena",email:"keitu.m@outlook.com",phone:"+27 76 333 4455",visits:6,ltv:3100,last:"3 weeks ago",tags:["At-Risk"],status:"at-risk",av:"KM",notes:"Missed last 2 appointments. Send re-engagement offer.",next:"Today 13:00",joined:"Dec 2024",avg:517},
  {id:7,name:"Amira Hassan",email:"amira.hassan@gmail.com",phone:"+27 84 666 7788",visits:12,ltv:7200,last:"1 week ago",tags:["Regular","Lashes"],status:"active",av:"AH",notes:"Lash fills every 3 weeks. Prepays. Very punctual.",next:"Today 14:30",joined:"Sep 2024",avg:600},
  {id:8,name:"Cara Fourie",email:"cara.f@gmail.com",phone:"+27 73 222 3344",visits:2,ltv:980,last:"2 months ago",tags:["Inactive"],status:"inactive",av:"CF",notes:"Cancelled today. Send win-back campaign.",next:null,joined:"Feb 2025",avg:490},
];
const TXNS=[
  {id:"TXN-2841",date:"Today 09:02",client:"Thandi Nkosi",amount:950,fee:23.75,net:926.25,method:"Card",status:"settled"},
  {id:"TXN-2840",date:"Today 09:31",client:"Sarah Mitchell",amount:280,fee:7.00,net:273.00,method:"Card",status:"settled"},
  {id:"TXN-2839",date:"Today 09:55",client:"Priya Pillay",amount:750,fee:18.75,net:731.25,method:"PayLink",status:"pending"},
  {id:"TXN-2838",date:"Yesterday",client:"Nomsa Dlamini",amount:1400,fee:35.00,net:1365.00,method:"Card",status:"settled"},
  {id:"TXN-2837",date:"Yesterday",client:"Jessica vdB",amount:420,fee:10.50,net:409.50,method:"EFT",status:"settled"},
  {id:"TXN-2836",date:"2 days ago",client:"Amira Hassan",amount:680,fee:17.00,net:663.00,method:"Card",status:"settled"},
  {id:"TXN-2835",date:"2 days ago",client:"Keitumetse M.",amount:380,fee:9.50,net:370.50,method:"Card",status:"refunded"},
];
const BIZZES=[
  {id:1,name:"Glow Beauty Studio",plan:"Growth",staff:5,rev:84320,com:2108,status:"active",loc:"Johannesburg"},
  {id:2,name:"The Nail Bar",plan:"Starter",staff:2,rev:28400,com:994,status:"active",loc:"Cape Town"},
  {id:3,name:"Serenity Wellness Spa",plan:"Professional",staff:12,rev:192000,com:2880,status:"active",loc:"Sandton"},
  {id:4,name:"Cuts & Curls",plan:"Starter",staff:3,rev:31200,com:1092,status:"active",loc:"Pretoria"},
  {id:5,name:"Pure Skin Clinic",plan:"Growth",staff:6,rev:95600,com:2390,status:"trial",loc:"Durban"},
  {id:6,name:"Balance Physio",plan:"Growth",staff:4,rev:72400,com:1810,status:"active",loc:"Johannesburg"},
  {id:7,name:"Elite Lashes",plan:"Starter",staff:1,rev:18600,com:651,status:"active",loc:"Cape Town"},
];
const INIT_CONVOS=[
  {id:1,name:"Thandi Nkosi",av:"TN",preview:"Thank you! See you at 9am",time:"08:42",unread:0,msgs:[
    {from:"client",text:"Hi, I want to book a haircut for tomorrow please?",time:"08:30"},
    {from:"bot",text:"Hi Thandi! Shall I send you a booking link for Ayesha?",time:"08:30"},
    {from:"client",text:"Yes please!",time:"08:31"},
    {from:"bot",text:"Book here: glow.flowdesk.co/book?ref=wa-thandi",time:"08:31",isLink:true},
    {from:"client",text:"Done! I booked for 9am tomorrow",time:"08:41"},
    {from:"bot",text:"Confirmed! Tomorrow at 9:00am with Ayesha. R200 deposit received.",time:"08:41"},
    {from:"client",text:"Thank you! See you at 9am",time:"08:42"},
  ]},
  {id:2,name:"Zintle Mabunda",av:"ZM",preview:"What are your prices for balayage?",time:"10:15",unread:2,msgs:[
    {from:"client",text:"Hello! I saw your page on Instagram. What are your prices for balayage?",time:"10:14"},
    {from:"bot",text:"Balayage from R900 (short) to R1,800 (long), includes toning and blowdry. Want to book?",time:"10:14"},
    {from:"client",text:"What are your prices for balayage?",time:"10:15"},
  ]},
  {id:3,name:"Priya Pillay",av:"PP",preview:"Payment link received, paying now",time:"09:58",unread:0,msgs:[
    {from:"bot",text:"Hi Priya! Your balance for today is R750.",time:"09:55"},
    {from:"bot",text:"pay.flowdesk.co/ref/PP-750-0509",time:"09:55",isLink:true},
    {from:"client",text:"Payment link received, paying now",time:"09:58"},
    {from:"bot",text:"Payment confirmed! R750 received. See you at 10:00!",time:"09:59"},
  ]},
  {id:4,name:"New Lead",av:"NL",preview:"Do you do keratin treatments?",time:"Yesterday",unread:1,msgs:[
    {from:"client",text:"Do you do keratin treatments?",time:"Yesterday 16:30"},
    {from:"bot",text:"Yes! Brazilian Keratin from R850. Results last 3-4 months. Book a consultation?",time:"Yesterday 16:30"},
  ]},
];
const STAFF=[
  {name:"Ayesha K.",role:"Senior Stylist",appts:3,rev:3170,rating:4.9,av:"AK"},
  {name:"Precious M.",role:"Nail Tech",appts:2,rev:700,rating:4.8,av:"PM"},
  {name:"Lindiwe Z.",role:"Beauty Therapist",appts:2,rev:1430,rating:4.9,av:"LZ"},
  {name:"Thabo S.",role:"Stylist",appts:1,rev:380,rating:4.7,av:"TS"},
];
const INVOICE_CLIENTS=[
  {name:"Priya Pillay",av:"PP",email:"priya.pillay@workcorp.co.za",address:"22 Commerce Park, Sandton, 2196"},
  {name:"Thandi Nkosi",av:"TN",email:"thandi.n@gmail.com",address:"14 Rosebank Ave, Johannesburg, 2196"},
  {name:"Jessica van der Berg",av:"JV",email:"jess.vdb@gmail.com",address:"8 Oak Street, Bryanston, 2021"},
  {name:"Amira Hassan",av:"AH",email:"amira.hassan@gmail.com",address:"55 Rivonia Rd, Sandton, 2128"},
  {name:"Nomsa Dlamini",av:"ND",email:"nomsa.d@gmail.com",address:"7 Main Reef Rd, Johannesburg, 2001"},
  {name:"Sarah Mitchell",av:"SM",email:"sarah.m@icloud.com",address:"3 Berea Rd, Johannesburg, 2198"},
];
const INIT_INVOICES=[
  {id:"INV-0041",client:"Priya Pillay",av:"PP",email:"priya.pillay@workcorp.co.za",address:"22 Commerce Park, Sandton",date:"2026-05-09",due:"2026-05-23",items:[{desc:"Luxury Facial + Massage",qty:1,rate:750},{desc:"Aromatherapy add-on",qty:1,rate:120}],taxPct:15,notes:"Corporate invoice — PO #4421",status:"sent"},
  {id:"INV-0040",client:"Thandi Nkosi",av:"TN",email:"thandi.n@gmail.com",address:"14 Rosebank Ave, Johannesburg",date:"2026-05-07",due:"2026-05-21",items:[{desc:"Full Highlights + Blowdry",qty:1,rate:950}],taxPct:15,notes:"",status:"paid"},
  {id:"INV-0039",client:"Jessica van der Berg",av:"JV",email:"jess.vdb@gmail.com",address:"8 Oak Street, Bryanston",date:"2026-04-28",due:"2026-05-12",items:[{desc:"Gel Nails",qty:1,rate:280},{desc:"Nail Art — full set",qty:1,rate:140}],taxPct:15,notes:"",status:"overdue"},
  {id:"INV-0038",client:"Amira Hassan",av:"AH",email:"amira.hassan@gmail.com",address:"55 Rivonia Rd, Sandton",date:"2026-04-22",due:"2026-05-06",items:[{desc:"Lash Extensions — Classic Full Set",qty:1,rate:680}],taxPct:15,notes:"",status:"paid"},
  {id:"INV-0037",client:"Nomsa Dlamini",av:"ND",email:"nomsa.d@gmail.com",address:"7 Main Reef Rd, Johannesburg",date:"2026-05-09",due:"2026-05-23",items:[{desc:"Balayage Full",qty:1,rate:1400}],taxPct:15,notes:"Awaiting client approval",status:"draft"},
  {id:"INV-0036",client:"Sarah Mitchell",av:"SM",email:"sarah.m@icloud.com",address:"3 Berea Rd, Johannesburg",date:"2026-05-02",due:"2026-05-16",items:[{desc:"Classic Manicure",qty:1,rate:280}],taxPct:15,notes:"",status:"paid"},
];
function calcInv(inv) {
  var sub=inv.items.reduce(function(a,it){return a+(it.qty||1)*it.rate;},0);
  var tax=Math.round(sub*(inv.taxPct||15)/100*100)/100;
  return {subtotal:sub,tax:tax,total:Math.round((sub+tax)*100)/100};
}
const AV_COLORS={TN:"#be185d",SM:"#7c3aed",PP:"#d97706",ND:"#16a34a",JV:"#0891b2",KM:"#ea580c",AH:"#be185d",CF:"#6d6880",ZM:"#c026d3",NL:"#9ca3af",AO:"#be185d",AK:"#be185d",PM:"#7c3aed",LZ:"#0891b2",TS:"#d97706"};
const NAV_ITEMS=[
  {id:"dashboard",icon:"ti-layout-dashboard",label:"Dashboard"},
  {id:"bookings",icon:"ti-calendar-event",label:"Bookings"},
  {id:"clients",icon:"ti-users",label:"Clients"},
  {id:"payments",icon:"ti-credit-card",label:"Payments"},
  {id:"invoices",icon:"ti-file-invoice",label:"Invoices"},
  {id:"whatsapp",icon:"ti-brand-whatsapp",label:"WhatsApp",badge:2},
  {id:"marketing",icon:"ti-speakerphone",label:"Marketing"},
];

/* ── atoms ───────────────────────────────────────────────────────────────── */
function Ic({n,size,style}) {
  size=size||16;
  return <i className={"ti "+n} style={Object.assign({fontSize:size,lineHeight:1},style||{})} aria-hidden="true"/>;
}
function Av({i,size}) {
  size=size||34;
  var bg=AV_COLORS[i]||"#be185d";
  return <div style={{width:size,height:size,borderRadius:"50%",background:bg+"18",border:"1.5px solid "+bg+"40",display:"flex",alignItems:"center",justifyContent:"center",fontSize:Math.round(size*0.33),fontWeight:700,color:bg,flexShrink:0,fontFamily:"inherit"}}>{i}</div>;
}
function Tag({label}) {
  var map={
    VIP:[C.aBg,"#92400e"],Regular:[C.pDim,C.p],New:[C.gBg,"#166534"],
    "At-Risk":[C.oBg,"#9a3412"],Inactive:[C.s3,C.sec],Nails:[C.vBg,C.v],
    Facial:[C.tBg,C.t],Hair:[C.pDim,C.p],Lashes:[C.tBg,C.t],
    confirmed:[C.gBg,"#166534"],completed:[C.gBg,"#166534"],
    "in-progress":[C.pDim,C.p],pending:[C.aBg,"#92400e"],
    cancelled:[C.rBg,C.r],settled:[C.gBg,"#166534"],refunded:[C.rBg,C.r],
    active:[C.gBg,"#166534"],"at-risk":[C.oBg,"#9a3412"],inactive:[C.s3,C.sec],
    trial:[C.pDim,C.p],Starter:[C.s3,C.sec],Growth:[C.pDim,C.p],Professional:[C.vBg,C.v],
  };
  var s=map[label]||[C.s3,C.sec];
  return <span style={{fontSize:10,fontWeight:700,padding:"2px 9px",borderRadius:20,background:s[0],color:s[1],whiteSpace:"nowrap",letterSpacing:0.2,display:"inline-block"}}>{label}</span>;
}
function KPI({label,value,sub,color,iconName,mob}) {
  return(
    <div style={{background:C.s1,border:"1px solid "+C.border,borderTop:"2px solid "+color,borderRadius:12,padding:mob?"12px 14px":"16px 20px",flex:1,minWidth:mob?0:140,boxShadow:C.sh}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
        <div style={{fontSize:mob?10:11,color:C.sec,fontWeight:500}}>{label}</div>
        {iconName&&<div style={{width:30,height:30,borderRadius:8,background:color+"15",display:"flex",alignItems:"center",justifyContent:"center"}}><Ic n={iconName} size={15} style={{color:color}}/></div>}
      </div>
      <div style={{fontSize:mob?20:24,fontWeight:800,color:C.text,letterSpacing:-0.5}}>{value}</div>
      {sub&&<div style={{fontSize:10,color:C.sec,marginTop:4}}>{sub}</div>}
    </div>
  );
}
function CT({active,payload,label}) {
  if(!active||!payload||!payload.length) return null;
  return(
    <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:10,padding:"10px 14px",fontSize:12,boxShadow:C.shMd}}>
      <div style={{color:C.sec,marginBottom:6,fontWeight:600}}>{label}</div>
      {payload.map(function(p,i){return <div key={i} style={{color:p.color||C.p,fontWeight:700,marginBottom:2}}>{p.name}: {p.value}</div>;})}
    </div>
  );
}

/* ── page: dashboard (business) ──────────────────────────────────────────── */
function PageDashBiz({setSection,mob}) {
  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(4,1fr)",gap:mob?10:14,marginBottom:16}}>
        <KPI mob={mob} label="Today's Revenue" value="R1,230" sub="R6,460 expected" color={C.p} iconName="ti-cash"/>
        <KPI mob={mob} label="Appointments" value="8" sub="1 live · 1 cancelled" color={C.v} iconName="ti-calendar"/>
        <KPI mob={mob} label="Active Clients" value="143" sub="+3 this week" color={C.t} iconName="ti-users"/>
        <KPI mob={mob} label="Pending Payments" value="R2,980" sub="3 awaiting" color={C.a} iconName="ti-clock"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 290px",gap:14,marginBottom:14}}>
        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:mob?14:20,boxShadow:C.sh}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:C.text}}>Revenue Trend</div>
              <div style={{fontSize:11,color:C.sec}}>Last 7 weeks</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:mob?16:20,fontWeight:800,color:C.text}}>R31,200</div>
              <div style={{fontSize:11,color:C.g,fontWeight:600}}>+9.4% vs prior</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={mob?140:170}>
            <AreaChart data={revData} margin={{top:4,right:4,bottom:0,left:-20}}>
              <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.p} stopOpacity={0.15}/><stop offset="95%" stopColor={C.p} stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="d" tick={{fill:C.sec,fontSize:9}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.sec,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={function(v){return "R"+Math.round(v/1000)+"k";}}/>
              <Tooltip content={<CT/>}/>
              <Area type="monotone" dataKey="r" name="Revenue" stroke={C.p} strokeWidth={2} fill="url(#pg)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {!mob&&(
          <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:20,boxShadow:C.sh}}>
            <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:4}}>Staff Today</div>
            <div style={{fontSize:11,color:C.sec,marginBottom:14}}>Live performance</div>
            {STAFF.map(function(s){return(
              <div key={s.name} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:"1px solid "+C.border}}>
                <Av i={s.av} size={32}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:600,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{s.name}</div>
                  <div style={{fontSize:10,color:C.sec}}>{s.appts} appts · R{s.rev.toLocaleString()}</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:3}}>
                  <Ic n="ti-star-filled" size={11} style={{color:C.a}}/>
                  <span style={{fontSize:11,fontWeight:700,color:C.text}}>{s.rating}</span>
                </div>
              </div>
            );})}
          </div>
        )}
      </div>

      {mob&&(
        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:14,marginBottom:14,boxShadow:C.sh}}>
          <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:10}}>Staff Today</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {STAFF.map(function(s){return(
              <div key={s.name} style={{background:C.s2,border:"1px solid "+C.border,borderRadius:10,padding:"10px 12px",display:"flex",gap:8,alignItems:"center"}}>
                <Av i={s.av} size={28}/>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:11,fontWeight:600,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.name}</div>
                  <div style={{fontSize:10,color:C.p,fontWeight:600}}>R{s.rev.toLocaleString()}</div>
                </div>
              </div>
            );})}
          </div>
        </div>
      )}

      <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:14,marginBottom:14}}>
        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:mob?14:20,boxShadow:C.sh}}>
          <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:4}}>Today's Schedule</div>
          <div style={{fontSize:11,color:C.sec,marginBottom:12}}>Saturday, 9 May 2026</div>
          {BOOKINGS.slice(0,mob?4:5).map(function(b){return(
            <div key={b.id} style={{display:"flex",gap:8,alignItems:"center",padding:"9px 0",borderBottom:"1px solid "+C.border}}>
              <div style={{fontSize:11,fontWeight:700,width:36,flexShrink:0,color:b.status==="in-progress"?C.p:C.sec}}>{b.time}</div>
              <Av i={b.av} size={28}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:600,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.client}</div>
                <div style={{fontSize:10,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{mob?b.service.split(" ").slice(0,2).join(" ")+"…":b.service}</div>
              </div>
              <Tag label={b.status}/>
            </div>
          );})}
          <button onClick={function(){setSection("bookings");}} style={{marginTop:12,width:"100%",padding:"8px",background:C.pBg,border:"1px solid "+C.pLight,borderRadius:8,color:C.p,fontSize:12,fontWeight:600,cursor:"pointer"}}>View all bookings</button>
        </div>

        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:mob?14:20,boxShadow:C.sh}}>
          <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:4}}>Smart Insights</div>
          <div style={{fontSize:11,color:C.sec,marginBottom:12}}>AI-powered actions</div>
          {[
            {icon:"ti-cake",msg:"Priya Pillay's birthday in 3 days",action:"Send offer",color:C.a},
            {icon:"ti-alert-triangle",msg:"Keitumetse hasn't booked in 3 weeks",action:"Re-engage",color:C.o},
            {icon:"ti-package",msg:"Keratin stock: only 2 units left",action:"Reorder",color:C.r},
            {icon:"ti-message-circle",msg:"Cara cancelled — win her back",action:"Send WA",color:C.v},
          ].map(function(ins,i){return(
            <div key={i} style={{display:"flex",gap:10,alignItems:"center",padding:"9px 12px",marginBottom:6,background:C.s2,borderRadius:9,border:"1px solid "+C.border}}>
              <div style={{width:28,height:28,borderRadius:7,background:ins.color+"15",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Ic n={ins.icon} size={14} style={{color:ins.color}}/>
              </div>
              <div style={{flex:1,fontSize:12,color:C.text,lineHeight:1.4}}>{ins.msg}</div>
              <button style={{fontSize:10,fontWeight:700,padding:"4px 10px",background:ins.color+"12",border:"1px solid "+ins.color+"30",borderRadius:16,color:ins.color,cursor:"pointer",whiteSpace:"nowrap"}}>{ins.action}</button>
            </div>
          );})}
        </div>
      </div>

      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {[
          ["ti-plus","New Booking",C.p,C.pBg,C.pLight,"bookings"],
          ["ti-send","Send Reminder",C.v,C.vBg,C.v+"30","whatsapp"],
          ["ti-file-invoice","Create Invoice",C.t,C.tBg,C.t+"30","invoices"],
          ["ti-speakerphone","Campaign",C.a,C.aBg,C.a+"30","marketing"],
        ].map(function(it){return(
          <button key={it[1]} onClick={function(){setSection(it[5]);}} style={{display:"flex",alignItems:"center",gap:6,padding:mob?"8px 12px":"10px 16px",borderRadius:9,background:it[3],border:"1px solid "+it[4],color:it[2],fontSize:mob?11:12,fontWeight:600,cursor:"pointer"}}>
            <Ic n={it[0]} size={14} style={{color:it[2]}}/>{it[1]}
          </button>
        );})}
      </div>
    </div>
  );
}

/* ── page: dashboard (platform) ──────────────────────────────────────────── */
function PageDashPlatform({mob}) {
  var totalRev=BIZZES.reduce(function(a,b){return a+b.rev;},0);
  var totalCom=BIZZES.reduce(function(a,b){return a+b.com;},0);
  return(
    <div>
      <div style={{background:C.pDim,border:"1px solid "+C.pLight,borderRadius:10,padding:"10px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
        <Ic n="ti-crown" size={16} style={{color:C.p,flexShrink:0}}/>
        <span style={{fontSize:12,color:C.p,fontWeight:600}}>Platform Owner View — all businesses, commission and subscription revenue</span>
      </div>
      <div style={{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(4,1fr)",gap:mob?10:14,marginBottom:16}}>
        <KPI mob={mob} label="Active Businesses" value="143" sub="+12 this month" color={C.p} iconName="ti-building-store"/>
        <KPI mob={mob} label="Platform MRR" value="R98K" sub="Subscriptions" color={C.v} iconName="ti-trending-up"/>
        <KPI mob={mob} label="Commission (May)" value="R23.6K" sub="2.5% avg rate" color={C.t} iconName="ti-coins"/>
        <KPI mob={mob} label="Volume (May)" value="R944K" sub="All businesses" color={C.a} iconName="ti-chart-bar"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 250px",gap:14,marginBottom:14}}>
        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:mob?14:20,boxShadow:C.sh}}>
          <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:4}}>Platform Revenue Growth</div>
          <div style={{fontSize:11,color:C.sec,marginBottom:14}}>Subscriptions vs Commission (R thousands)</div>
          <ResponsiveContainer width="100%" height={mob?150:200}>
            <BarChart data={platData} margin={{top:4,right:4,bottom:0,left:-20}}>
              <XAxis dataKey="m" tick={{fill:C.sec,fontSize:9}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.sec,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={function(v){return "R"+v+"k";}}/>
              <Tooltip content={<CT/>}/>
              <Bar dataKey="sub" name="Subscriptions" fill={C.p} radius={[4,4,0,0]}/>
              <Bar dataKey="com" name="Commission" fill={C.v} radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {!mob&&(
          <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:20,boxShadow:C.sh}}>
            <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:4}}>Plan Distribution</div>
            <div style={{fontSize:11,color:C.sec,marginBottom:12}}>143 total businesses</div>
            <ResponsiveContainer width="100%" height={110}>
              <PieChart>
                <Pie data={[{name:"Starter",value:68},{name:"Growth",value:54},{name:"Professional",value:18},{name:"Enterprise",value:3}]} cx="50%" cy="50%" innerRadius={30} outerRadius={48} dataKey="value" stroke="none">
                  <Cell fill={C.mut}/><Cell fill={C.p}/><Cell fill={C.v}/><Cell fill={C.a}/>
                </Pie>
                <Tooltip content={<CT/>}/>
              </PieChart>
            </ResponsiveContainer>
            {[["Starter","68",C.sec],["Growth","54",C.p],["Professional","18",C.v],["Enterprise","3",C.a]].map(function(it){return(
              <div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"4px 0",borderBottom:"1px solid "+C.border}}>
                <span style={{color:C.sec}}>{it[0]}</span><span style={{fontWeight:700,color:it[2]}}>{it[1]}</span>
              </div>
            );})}
          </div>
        )}
      </div>

      <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:mob?14:20,boxShadow:C.sh}}>
        <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:14}}>All Businesses — Commission Overview</div>
        {mob?(
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {BIZZES.map(function(b){return(
              <div key={b.id} style={{background:C.s2,border:"1px solid "+C.border,borderRadius:10,padding:"12px 14px"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                  <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{b.name}</div><div style={{fontSize:11,color:C.sec}}>{b.loc} · {b.staff} staff</div></div>
                  <div style={{display:"flex",gap:4}}><Tag label={b.plan}/><Tag label={b.status}/></div>
                </div>
                <div style={{display:"flex",gap:16}}>
                  <div><div style={{fontSize:10,color:C.sec}}>Revenue</div><div style={{fontSize:13,fontWeight:700,color:C.text}}>R{b.rev.toLocaleString()}</div></div>
                  <div><div style={{fontSize:10,color:C.sec}}>Commission</div><div style={{fontSize:13,fontWeight:700,color:C.p}}>R{b.com.toLocaleString()}</div></div>
                </div>
              </div>
            );})}
            <div style={{background:C.pDim,border:"1px solid "+C.pLight,borderRadius:10,padding:"12px 14px",display:"flex",justifyContent:"space-between"}}>
              <div><div style={{fontSize:10,color:C.sec}}>Total Revenue</div><div style={{fontSize:15,fontWeight:800,color:C.p}}>R{totalRev.toLocaleString()}</div></div>
              <div style={{textAlign:"right"}}><div style={{fontSize:10,color:C.sec}}>Total Commission</div><div style={{fontSize:15,fontWeight:800,color:C.v}}>R{totalCom.toLocaleString()}</div></div>
            </div>
          </div>
        ):(
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead><tr style={{borderBottom:"1px solid "+C.border}}>
              {["Business","Location","Plan","Staff","Revenue","Commission","Status"].map(function(h){return <th key={h} style={{padding:"9px 10px",textAlign:"left",color:C.sec,fontWeight:600,whiteSpace:"nowrap",fontSize:11}}>{h}</th>;})}
            </tr></thead>
            <tbody>
              {BIZZES.map(function(b){return(
                <tr key={b.id} style={{borderBottom:"1px solid "+C.border}}>
                  <td style={{padding:"11px 10px",color:C.text,fontWeight:600}}>{b.name}</td>
                  <td style={{padding:"11px 10px",color:C.sec}}>{b.loc}</td>
                  <td style={{padding:"11px 10px"}}><Tag label={b.plan}/></td>
                  <td style={{padding:"11px 10px",color:C.sec,textAlign:"center"}}>{b.staff}</td>
                  <td style={{padding:"11px 10px",color:C.text,fontWeight:600}}>R{b.rev.toLocaleString()}</td>
                  <td style={{padding:"11px 10px",color:C.p,fontWeight:700}}>R{b.com.toLocaleString()}</td>
                  <td style={{padding:"11px 10px"}}><Tag label={b.status}/></td>
                </tr>
              );})}
              <tr style={{background:C.pBg,borderTop:"1px solid "+C.pLight}}>
                <td colSpan={4} style={{padding:"11px 10px",color:C.p,fontWeight:700,fontSize:11}}>PLATFORM TOTALS</td>
                <td style={{padding:"11px 10px",color:C.text,fontWeight:800}}>R{totalRev.toLocaleString()}</td>
                <td style={{padding:"11px 10px",color:C.p,fontWeight:800}}>R{totalCom.toLocaleString()}</td>
                <td/>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ── page: bookings ──────────────────────────────────────────────────────── */
function PageBookings({onNew,mob}) {
  const [filter,setFilter]=useState("all");
  const [bookings,setBookings]=useState(BOOKINGS);
  var shown=filter==="all"?bookings:bookings.filter(function(b){return b.status===filter;});
  function checkIn(id){setBookings(function(p){return p.map(function(b){return b.id===id?Object.assign({},b,{status:"in-progress"}):b;});});}
  function complete(id){setBookings(function(p){return p.map(function(b){return b.id===id?Object.assign({},b,{status:"completed",paid:true}):b;});});}
  var filters=mob
    ?[["all","All"],["confirmed","Confirmed"],["completed","Done"],["cancelled","Cancelled"]]
    :[["all","All ("+bookings.length+")"],["confirmed","Confirmed"],["in-progress","In Progress"],["completed","Completed"],["cancelled","Cancelled"]];
  return(
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,gap:10}}>
        <div style={{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto"}}>
          {filters.map(function(it){return(
            <button key={it[0]} onClick={function(){setFilter(it[0]);}} style={{padding:"6px 14px",borderRadius:20,border:"1px solid "+(filter===it[0]?C.p:C.border),background:filter===it[0]?C.pBg:"transparent",color:filter===it[0]?C.p:C.sec,fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>{it[1]}</button>
          );})}
        </div>
        <button onClick={onNew} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>
          <Ic n="ti-plus" size={14} style={{color:"#fff"}}/>New
        </button>
      </div>

      <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",marginBottom:14,boxShadow:C.sh}}>
        {shown.map(function(b,i){return(
          <div key={b.id} style={{padding:mob?"12px 14px":"13px 18px",borderBottom:i<shown.length-1?"1px solid "+C.border:"none",background:b.status==="in-progress"?C.pDim:"transparent"}}>
            {mob?(
              <div>
                <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:8}}>
                  <Av i={b.av} size={36}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",justifyContent:"space-between"}}>
                      <div style={{fontSize:13,fontWeight:700,color:C.text}}>{b.client}</div>
                      <div style={{fontSize:14,fontWeight:800,color:C.text}}>R{b.amount.toLocaleString()}</div>
                    </div>
                    <div style={{fontSize:11,color:C.sec,marginTop:2}}>{b.service}</div>
                    <div style={{display:"flex",gap:8,alignItems:"center",marginTop:6}}>
                      <span style={{fontSize:11,color:b.status==="in-progress"?C.p:C.sec,fontWeight:700}}>{b.time}</span>
                      <span style={{color:C.mut}}>·</span>
                      <span style={{fontSize:10,color:C.sec}}>{b.staff}</span>
                      <Tag label={b.status}/>
                    </div>
                  </div>
                </div>
                <div style={{display:"flex",gap:8}}>
                  {b.status==="confirmed"&&<button onClick={function(){checkIn(b.id);}} style={{flex:1,fontSize:11,padding:"6px",background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,borderRadius:7,cursor:"pointer",fontWeight:600}}>Check In</button>}
                  {b.status==="in-progress"&&<button onClick={function(){complete(b.id);}} style={{flex:1,fontSize:11,padding:"6px",background:C.pBg,border:"1px solid "+C.pLight,color:C.p,borderRadius:7,cursor:"pointer",fontWeight:600}}>Complete</button>}
                  <button style={{flex:1,fontSize:11,padding:"6px",background:C.s2,border:"1px solid "+C.border,color:C.sec,borderRadius:7,cursor:"pointer"}}>{b.paid?"Paid":"Charge"}</button>
                </div>
              </div>
            ):(
              <div style={{display:"flex",gap:12,alignItems:"center"}}>
                <div style={{width:46,textAlign:"center",flexShrink:0}}>
                  <div style={{fontSize:13,fontWeight:700,color:b.status==="in-progress"?C.p:C.sec}}>{b.time}</div>
                  <div style={{fontSize:10,color:C.mut}}>{b.dur}m</div>
                </div>
                <Av i={b.av} size={36}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:700,color:C.text}}>{b.client}</div>
                  <div style={{fontSize:11,color:C.sec}}>{b.service} · {b.staff}</div>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:14,fontWeight:800,color:C.text}}>R{b.amount.toLocaleString()}</div>
                  <div style={{fontSize:10,color:b.paid?C.g:C.a,fontWeight:600}}>{b.paid?"Paid":"Unpaid"}</div>
                </div>
                <Tag label={b.status}/>
                <div style={{display:"flex",gap:6,flexShrink:0}}>
                  {b.status==="confirmed"&&<button onClick={function(){checkIn(b.id);}} style={{fontSize:10,padding:"5px 10px",background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,borderRadius:6,cursor:"pointer",fontWeight:600}}>Check In</button>}
                  {b.status==="in-progress"&&<button onClick={function(){complete(b.id);}} style={{fontSize:10,padding:"5px 10px",background:C.pBg,border:"1px solid "+C.pLight,color:C.p,borderRadius:6,cursor:"pointer",fontWeight:600}}>Complete</button>}
                </div>
              </div>
            )}
          </div>
        );})}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:"14px 16px",boxShadow:C.sh}}>
          <div style={{fontSize:10,color:C.sec,marginBottom:4,fontWeight:600}}>TODAY'S POTENTIAL</div>
          <div style={{fontSize:mob?20:24,fontWeight:800,color:C.p}}>R{bookings.filter(function(b){return b.status!=="cancelled";}).reduce(function(a,b){return a+b.amount;},0).toLocaleString()}</div>
        </div>
        <div style={{background:C.pDim,border:"1px solid "+C.pLight,borderRadius:12,padding:"14px 16px"}}>
          <div style={{fontSize:10,color:C.sec,marginBottom:4,fontWeight:600}}>PLATFORM FEE (2.5%)</div>
          <div style={{fontSize:mob?20:24,fontWeight:800,color:C.p}}>R{Math.round(bookings.filter(function(b){return b.status!=="cancelled";}).reduce(function(a,b){return a+b.amount;},0)*0.025).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}

/* ── page: clients ───────────────────────────────────────────────────────── */
function PageClients({mob}) {
  const [search,setSearch]=useState("");
  const [filt,setFilt]=useState("all");
  const [sel,setSel]=useState(null);
  var shown=CLIENTS.filter(function(c){
    var m=c.name.toLowerCase().includes(search.toLowerCase())||c.email.toLowerCase().includes(search.toLowerCase());
    if(filt==="vip") return m&&c.tags.includes("VIP");
    if(filt==="at-risk") return m&&(c.status==="at-risk"||c.status==="inactive");
    if(filt==="active") return m&&c.status==="active";
    return m;
  });
  var selC=CLIENTS.find(function(c){return c.id===sel;});

  if(mob&&selC) return(
    <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:16,boxShadow:C.sh}}>
      <button onClick={function(){setSel(null);}} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",color:C.p,fontSize:13,fontWeight:600,cursor:"pointer",marginBottom:16,padding:0}}>
        <Ic n="ti-arrow-left" size={16} style={{color:C.p}}/> Back to clients
      </button>
      <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:16}}>
        <Av i={selC.av} size={54}/>
        <div>
          <div style={{fontSize:18,fontWeight:800,color:C.text}}>{selC.name}</div>
          <div style={{fontSize:11,color:C.sec}}>Client since {selC.joined}</div>
          <div style={{display:"flex",gap:4,marginTop:4}}>{selC.tags.map(function(t){return <Tag key={t} label={t}/>;})}</div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
        {[["Visits",selC.visits],["LTV","R"+selC.ltv.toLocaleString()],["Avg Spend","R"+selC.avg],["Status",selC.status]].map(function(it){return(
          <div key={it[0]} style={{background:C.s2,border:"1px solid "+C.border,borderRadius:10,padding:"11px 12px"}}>
            <div style={{fontSize:10,color:C.sec,marginBottom:4}}>{it[0]}</div>
            <div style={{fontSize:14,fontWeight:700,color:C.p}}>{it[1]}</div>
          </div>
        );})}
      </div>
      {[["Email",selC.email],["Phone",selC.phone],["Next Appt",selC.next||"None booked"]].map(function(it){return(
        <div key={it[0]} style={{display:"flex",padding:"8px 0",borderBottom:"1px solid "+C.border,fontSize:12,gap:10}}>
          <span style={{color:C.sec,minWidth:64,flexShrink:0}}>{it[0]}</span>
          <span style={{color:C.text}}>{it[1]}</span>
        </div>
      );})}
      <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:10,padding:12,margin:"12px 0"}}>
        <div style={{fontSize:10,color:C.sec,marginBottom:4,fontWeight:600}}>NOTES</div>
        <div style={{fontSize:12,color:C.text,lineHeight:1.6}}>{selC.notes}</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {[["ti-calendar","Book",C.p],["ti-brand-whatsapp","WhatsApp",C.g],["ti-file-invoice","Invoice",C.v]].map(function(it){return(
          <button key={it[1]} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"10px 4px",borderRadius:9,background:it[2]+"10",border:"1px solid "+it[2]+"30",color:it[2],fontSize:11,fontWeight:700,cursor:"pointer"}}>
            <Ic n={it[0]} size={16} style={{color:it[2]}}/>{it[1]}
          </button>
        );})}
      </div>
    </div>
  );

  return(
    <div style={{display:"grid",gridTemplateColumns:(!mob&&sel)?"1fr 310px":"1fr",gap:14}}>
      <div>
        <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
          <div style={{flex:1,minWidth:160,background:C.s1,border:"1px solid "+C.border,borderRadius:9,padding:"8px 12px",display:"flex",alignItems:"center",gap:8,boxShadow:C.sh}}>
            <Ic n="ti-search" size={14} style={{color:C.sec}}/>
            <input value={search} onChange={function(e){setSearch(e.target.value);}} placeholder="Search clients…" style={{background:"none",border:"none",outline:"none",color:C.text,fontSize:12,width:"100%"}}/>
          </div>
          {[["all","All"],["active","Active"],["vip","VIP"],["at-risk","Risk"]].map(function(it){return(
            <button key={it[0]} onClick={function(){setFilt(it[0]);}} style={{padding:"6px 12px",borderRadius:20,border:"1px solid "+(filt===it[0]?C.p:C.border),background:filt===it[0]?C.pBg:"transparent",color:filt===it[0]?C.p:C.sec,fontSize:11,fontWeight:600,cursor:"pointer"}}>{it[1]}</button>
          );})}
        </div>
        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",boxShadow:C.sh}}>
          {shown.map(function(c,i){return(
            <div key={c.id} onClick={function(){setSel(sel===c.id?null:c.id);}} style={{display:"flex",gap:10,padding:"12px 14px",borderBottom:i<shown.length-1?"1px solid "+C.border:"none",cursor:"pointer",background:(!mob&&sel===c.id)?C.pDim:"transparent",alignItems:"center"}}>
              <Av i={c.av} size={mob?36:34}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:600,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</div>
                <div style={{display:"flex",gap:4,marginTop:3}}>{c.tags.slice(0,mob?1:2).map(function(t){return <Tag key={t} label={t}/>;})}</div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontSize:12,fontWeight:700,color:C.text}}>R{c.ltv.toLocaleString()}</div>
                <div style={{fontSize:10,color:C.sec}}>{mob?c.last:c.visits+" visits"}</div>
              </div>
              <Ic n="ti-chevron-right" size={14} style={{color:C.mut,flexShrink:0}}/>
            </div>
          );})}
        </div>
      </div>
      {!mob&&selC&&(
        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:20,alignSelf:"flex-start",boxShadow:C.shMd}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <Av i={selC.av} size={44}/>
              <div>
                <div style={{fontSize:15,fontWeight:700,color:C.text}}>{selC.name}</div>
                <div style={{fontSize:11,color:C.sec}}>Since {selC.joined}</div>
              </div>
            </div>
            <button onClick={function(){setSel(null);}} style={{background:"none",border:"none",color:C.sec,cursor:"pointer",padding:0}}>
              <Ic n="ti-x" size={16} style={{color:C.sec}}/>
            </button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
            {[["Visits",selC.visits],["LTV","R"+selC.ltv.toLocaleString()],["Avg","R"+selC.avg],["Tag",selC.tags[0]||"-"]].map(function(it){return(
              <div key={it[0]} style={{background:C.s2,border:"1px solid "+C.border,borderRadius:8,padding:"9px 12px"}}>
                <div style={{fontSize:10,color:C.sec,marginBottom:4}}>{it[0]}</div>
                <div style={{fontSize:13,fontWeight:700,color:C.p}}>{it[1]}</div>
              </div>
            );})}
          </div>
          {[["Email",selC.email],["Phone",selC.phone],["Next",selC.next||"None"]].map(function(it){return(
            <div key={it[0]} style={{display:"flex",gap:8,padding:"6px 0",borderBottom:"1px solid "+C.border,fontSize:12}}>
              <span style={{color:C.sec,minWidth:40}}>{it[0]}</span>
              <span style={{color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{it[1]}</span>
            </div>
          );})}
          <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:8,padding:10,margin:"10px 0"}}>
            <div style={{fontSize:10,color:C.sec,marginBottom:4,fontWeight:600}}>NOTES</div>
            <div style={{fontSize:12,color:C.text,lineHeight:1.6}}>{selC.notes}</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            {[["Book",C.p,C.pBg,C.pLight],["WhatsApp",C.g,C.gBg,C.g+"30"],["Invoice",C.v,C.vBg,C.v+"30"]].map(function(it){return(
              <button key={it[0]} style={{flex:1,padding:"8px 4px",borderRadius:8,background:it[2],border:"1px solid "+it[3],color:it[1],fontSize:11,fontWeight:700,cursor:"pointer"}}>{it[0]}</button>
            );})}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── page: payments ──────────────────────────────────────────────────────── */
function PagePayments({mob}) {
  var total=TXNS.reduce(function(a,t){return a+(t.status!=="refunded"?t.amount:0);},0);
  var fees=TXNS.reduce(function(a,t){return a+(t.status!=="refunded"?t.fee:0);},0);
  var net=TXNS.reduce(function(a,t){return a+(t.status!=="refunded"?t.net:0);},0);
  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(4,1fr)",gap:mob?10:14,marginBottom:16}}>
        <KPI mob={mob} label="Revenue (7 days)" value={"R"+Math.round(total)} sub="7 transactions" color={C.p} iconName="ti-cash"/>
        <KPI mob={mob} label="Platform Fee" value={"R"+fees.toFixed(0)} sub="2.5% Growth plan" color={C.v} iconName="ti-percentage"/>
        <KPI mob={mob} label="Your Net" value={"R"+Math.round(net)} sub="After platform fee" color={C.g} iconName="ti-circle-check"/>
        <KPI mob={mob} label="Pending" value="R750" sub="1 awaiting" color={C.a} iconName="ti-clock"/>
      </div>
      {mob?(
        <div>
          <div style={{background:C.pDim,border:"1px solid "+C.pLight,borderRadius:12,padding:16,marginBottom:14}}>
            <div style={{fontSize:11,fontWeight:700,color:C.p,marginBottom:12,letterSpacing:0.3}}>COMMISSION SPLIT EXAMPLE</div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6}}><span style={{color:C.sec}}>Client pays</span><span style={{color:C.text,fontWeight:700}}>R950.00</span></div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6}}><span style={{color:C.sec}}>Platform fee (2.5%)</span><span style={{color:C.r,fontWeight:700}}>-R23.75</span></div>
            <div style={{height:1,background:C.pLight,margin:"8px 0"}}/>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:14}}><span style={{color:C.p,fontWeight:700}}>You receive</span><span style={{color:C.g,fontWeight:800}}>R926.25</span></div>
          </div>
          <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",boxShadow:C.sh}}>
            {TXNS.map(function(t,i){return(
              <div key={t.id} style={{padding:"12px 14px",borderBottom:i<TXNS.length-1?"1px solid "+C.border:"none"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                  <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{t.client}</div><div style={{fontSize:11,color:C.sec}}>{t.date} · {t.method}</div></div>
                  <div style={{textAlign:"right"}}><div style={{fontSize:14,fontWeight:800,color:C.text}}>R{t.amount}</div><Tag label={t.status}/></div>
                </div>
                <div style={{display:"flex",gap:16}}>
                  <div><div style={{fontSize:10,color:C.sec}}>Platform fee</div><div style={{fontSize:12,color:C.r,fontWeight:600}}>-R{t.fee.toFixed(2)}</div></div>
                  <div><div style={{fontSize:10,color:C.sec}}>Your net</div><div style={{fontSize:12,color:C.g,fontWeight:700}}>R{t.net.toFixed(2)}</div></div>
                </div>
              </div>
            );})}
          </div>
        </div>
      ):(
        <div style={{display:"grid",gridTemplateColumns:"1fr 220px",gap:14}}>
          <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:20,boxShadow:C.sh}}>
            <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:4}}>Transactions</div>
            <div style={{fontSize:11,color:C.sec,marginBottom:14}}>Platform commission split shown per transaction</div>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
              <thead><tr style={{borderBottom:"1px solid "+C.border}}>
                {["ID","Date","Client","Amount","Platform Fee","Your Net","Method","Status"].map(function(h){return <th key={h} style={{padding:"7px 8px",textAlign:"left",color:C.sec,fontWeight:600,whiteSpace:"nowrap",fontSize:11}}>{h}</th>;})}
              </tr></thead>
              <tbody>
                {TXNS.map(function(t){return(
                  <tr key={t.id} style={{borderBottom:"1px solid "+C.border}}>
                    <td style={{padding:"10px 8px",color:C.mut,fontFamily:"monospace",fontSize:11}}>{t.id}</td>
                    <td style={{padding:"10px 8px",color:C.sec,whiteSpace:"nowrap"}}>{t.date}</td>
                    <td style={{padding:"10px 8px",color:C.text,fontWeight:600}}>{t.client}</td>
                    <td style={{padding:"10px 8px",color:C.text,fontWeight:700}}>R{t.amount.toFixed(2)}</td>
                    <td style={{padding:"10px 8px",color:C.r,fontWeight:600}}>-R{t.fee.toFixed(2)}</td>
                    <td style={{padding:"10px 8px",color:C.g,fontWeight:700}}>R{t.net.toFixed(2)}</td>
                    <td style={{padding:"10px 8px",color:C.sec}}>{t.method}</td>
                    <td style={{padding:"10px 8px"}}><Tag label={t.status}/></td>
                  </tr>
                );})}
              </tbody>
            </table>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,padding:20,boxShadow:C.sh}}>
              <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:14}}>Payment Methods</div>
              <ResponsiveContainer width="100%" height={110}>
                <PieChart>
                  <Pie data={payMethods} cx="50%" cy="50%" innerRadius={28} outerRadius={44} dataKey="value" stroke="none">
                    {payMethods.map(function(m,i){return <Cell key={i} fill={m.color}/>;})}</Pie>
                  <Tooltip content={<CT/>}/>
                </PieChart>
              </ResponsiveContainer>
              {payMethods.map(function(m){return(
                <div key={m.name} style={{display:"flex",justifyContent:"space-between",fontSize:11,padding:"4px 0",borderBottom:"1px solid "+C.border}}>
                  <span style={{color:C.sec}}>{m.name}</span><span style={{color:m.color,fontWeight:700}}>{m.value}%</span>
                </div>
              );})}
            </div>
            <div style={{background:C.pDim,border:"1px solid "+C.pLight,borderRadius:12,padding:16}}>
              <div style={{fontSize:11,fontWeight:700,color:C.p,marginBottom:10,letterSpacing:0.3}}>SPLIT EXAMPLE</div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}><span style={{color:C.sec}}>Client pays</span><span style={{color:C.text,fontWeight:700}}>R950.00</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}><span style={{color:C.sec}}>Platform (2.5%)</span><span style={{color:C.r,fontWeight:700}}>-R23.75</span></div>
              <div style={{height:1,background:C.pLight,margin:"6px 0"}}/>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><span style={{color:C.p,fontWeight:700}}>You receive</span><span style={{color:C.g,fontWeight:800}}>R926.25</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── page: whatsapp ──────────────────────────────────────────────────────── */
function PageWhatsApp({mob}) {
  const [convos,setConvos]=useState(INIT_CONVOS);
  const [active,setActive]=useState(null);
  const [input,setInput]=useState("");
  function send(){
    if(!input.trim()||active===null) return;
    var lower=input.toLowerCase();
    var u={from:"client",text:input,time:"Now"};
    var b;
    if(lower.includes("book")||lower.includes("appointment")) b={from:"bot",text:"Book here: glow.flowdesk.co/book?ref=wa",time:"Now",isLink:true};
    else if(lower.includes("price")||lower.includes("cost")) b={from:"bot",text:"Prices:\n- Cuts: R180-R320\n- Colour: R450-R1,800\n- Facials: R450-R750\n- Nails: R180-R480",time:"Now"};
    else if(lower.includes("pay")) b={from:"bot",text:"Pay here: pay.flowdesk.co/ref/GL-"+Math.floor(Math.random()*9000+1000),time:"Now",isLink:true};
    else b={from:"bot",text:"Thanks! Try: 'book', 'price' or 'pay' for quick help.",time:"Now"};
    setConvos(function(p){return p.map(function(c,i){return i===active?Object.assign({},c,{msgs:c.msgs.concat([u,b]),preview:input,unread:0}):c;});});
    setInput("");
  }
  var cur=active!==null?convos[active]:null;
  function ChatView({c}) {
    return(
      <div style={{display:"flex",flexDirection:"column"}}>
        <div style={{padding:"12px 16px",borderBottom:"1px solid "+C.border,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.s2}}>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            {mob&&<button onClick={function(){setActive(null);}} style={{background:"none",border:"none",color:C.p,cursor:"pointer",padding:0,marginRight:4}}><Ic n="ti-arrow-left" size={18} style={{color:C.p}}/></button>}
            <Av i={c.av} size={32}/>
            <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{c.name}</div><div style={{fontSize:10,color:C.g,fontWeight:600}}>Active now</div></div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button style={{fontSize:10,padding:"5px 10px",borderRadius:6,background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,cursor:"pointer",fontWeight:600}}>Human Mode</button>
            <button style={{fontSize:10,padding:"5px 10px",borderRadius:6,background:C.pBg,border:"1px solid "+C.pLight,color:C.p,cursor:"pointer",fontWeight:600}}>Profile</button>
          </div>
        </div>
        <div style={{padding:14,display:"flex",flexDirection:"column",gap:10,minHeight:280,background:C.bg}}>
          {c.msgs.map(function(m,i){return(
            <div key={i} style={{display:"flex",justifyContent:m.from==="client"?"flex-end":"flex-start",gap:6,alignItems:"flex-end"}}>
              {m.from==="bot"&&<div style={{width:22,height:22,borderRadius:"50%",background:C.pDim,border:"1px solid "+C.pLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n="ti-robot" size={11} style={{color:C.p}}/></div>}
              <div style={{maxWidth:"72%",padding:"8px 12px",borderRadius:m.from==="client"?"12px 12px 4px 12px":"12px 12px 12px 4px",background:m.from==="client"?C.p:"#ffffff",border:m.from==="client"?"none":"1px solid "+C.border,boxShadow:m.from==="client"?"none":C.sh,fontSize:12,color:m.from==="client"?"#fff":(m.isLink?C.p:C.text),lineHeight:1.5,whiteSpace:"pre-line"}}>
                {m.text}<div style={{fontSize:9,marginTop:4,textAlign:"right",color:m.from==="client"?"rgba(255,255,255,0.7)":C.mut}}>{m.time}{m.from==="bot"?" · Bot":""}</div>
              </div>
            </div>
          );})}
        </div>
        <div style={{padding:12,borderTop:"1px solid "+C.border,background:C.s1}}>
          <div style={{display:"flex",gap:6,marginBottom:8}}>
            {[["ti-calendar","Book Link",C.p],["ti-credit-card","Pay Link",C.v],["ti-template","Templates",C.t]].map(function(it){return(
              <button key={it[1]} style={{display:"flex",alignItems:"center",gap:4,fontSize:10,padding:"5px 8px",borderRadius:6,background:it[2]+"10",border:"1px solid "+it[2]+"25",color:it[2],cursor:"pointer",fontWeight:600}}>
                <Ic n={it[0]} size={11} style={{color:it[2]}}/>{it[1]}
              </button>
            );})}
          </div>
          <div style={{display:"flex",gap:8}}>
            <input value={input} onChange={function(e){setInput(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")send();}} placeholder='Try "book", "price" or "pay"' style={{flex:1,background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"9px 12px",color:C.text,fontSize:12,outline:"none"}}/>
            <button onClick={send} style={{display:"flex",alignItems:"center",gap:6,padding:"9px 16px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer"}}>
              <Ic n="ti-send" size={13} style={{color:"#fff"}}/>Send
            </button>
          </div>
        </div>
      </div>
    );
  }
  if(mob){
    if(cur) return <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",boxShadow:C.sh}}><ChatView c={cur}/></div>;
    return(
      <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",boxShadow:C.sh}}>
        <div style={{padding:"14px 16px",borderBottom:"1px solid "+C.border,background:C.s2,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontSize:14,fontWeight:700,color:C.text}}>WhatsApp Inbox</div>
          <div style={{display:"flex",gap:6,alignItems:"center",marginTop:3}}><div style={{width:6,height:6,borderRadius:"50%",background:C.g}}/><span style={{fontSize:11,color:C.g,fontWeight:600}}>Connected · Meta Business API</span></div></div>
        </div>
        {convos.map(function(c,i){return(
          <div key={c.id} onClick={function(){setActive(i);}} style={{display:"flex",gap:12,padding:"14px 16px",borderBottom:"1px solid "+C.border,cursor:"pointer",alignItems:"flex-start"}}>
            <Av i={c.av} size={42}/>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><div style={{fontSize:14,fontWeight:700,color:C.text}}>{c.name}</div><div style={{fontSize:11,color:C.sec}}>{c.time}</div></div>
              <div style={{fontSize:12,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.preview}</div>
            </div>
            {c.unread>0&&<div style={{width:20,height:20,borderRadius:"50%",background:C.p,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"#fff",flexShrink:0}}>{c.unread}</div>}
          </div>
        );})}
      </div>
    );
  }
  var ai=active!==null?active:0;
  var ac=convos[ai];
  return(
    <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",boxShadow:C.sh}}>
      <div style={{display:"grid",gridTemplateColumns:"240px 1fr"}}>
        <div style={{borderRight:"1px solid "+C.border,background:C.s2}}>
          <div style={{padding:"14px 16px",borderBottom:"1px solid "+C.border}}>
            <div style={{fontSize:13,fontWeight:700,color:C.text}}>WhatsApp Inbox</div>
            <div style={{display:"flex",gap:6,alignItems:"center",marginTop:4}}><div style={{width:6,height:6,borderRadius:"50%",background:C.g}}/><span style={{fontSize:11,color:C.g,fontWeight:600}}>Connected</span></div>
          </div>
          {convos.map(function(c,i){return(
            <div key={c.id} onClick={function(){setActive(i);}} style={{display:"flex",gap:10,padding:"12px 14px",borderBottom:"1px solid "+C.border,cursor:"pointer",background:ai===i?C.pDim:"transparent",alignItems:"flex-start"}}>
              <Av i={c.av} size={34}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><div style={{fontSize:12,fontWeight:700,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.name}</div><div style={{fontSize:10,color:C.sec,flexShrink:0}}>{c.time}</div></div>
                <div style={{fontSize:11,color:C.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.preview}</div>
              </div>
              {c.unread>0&&<div style={{width:18,height:18,borderRadius:"50%",background:C.p,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,color:"#fff",flexShrink:0}}>{c.unread}</div>}
            </div>
          );})}
        </div>
        <ChatView c={ac}/>
      </div>
    </div>
  );
}

/* ── page: marketing ─────────────────────────────────────────────────────── */
function PageMarketing({mob}) {
  var cmp=[
    {name:"May Re-engagement",type:"WhatsApp",seg:"Inactive 21+ days",sent:34,open:28,clicked:19,booked:11,status:"active",rev:"R8,240"},
    {name:"Birthday Offers — June",type:"Email + WA",seg:"Birthdays in June",sent:12,open:10,clicked:8,booked:6,status:"scheduled",rev:"R4,500"},
    {name:"VIP Thank You",type:"Email",seg:"VIP clients",sent:18,open:16,clicked:10,booked:0,status:"completed",rev:"R0"},
    {name:"Facial Service Launch",type:"SMS + WA",seg:"All active",sent:143,open:89,clicked:54,booked:22,status:"completed",rev:"R16,500"},
  ];
  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(4,1fr)",gap:mob?10:14,marginBottom:16}}>
        <KPI mob={mob} label="Campaigns" value="4" sub="2 done · 1 active" color={C.p} iconName="ti-speakerphone"/>
        <KPI mob={mob} label="Messages Sent" value="207" sub="All channels" color={C.v} iconName="ti-send"/>
        <KPI mob={mob} label="Revenue" value="R29.2K" sub="From campaigns" color={C.g} iconName="ti-cash"/>
        <KPI mob={mob} label="Open Rate" value="78%" sub="Industry avg: 42%" color={C.a} iconName="ti-mail-opened"/>
      </div>
      <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",marginBottom:14,boxShadow:C.sh}}>
        {cmp.map(function(c,i){return(
          <div key={c.name} style={{padding:mob?"12px 14px":"16px 20px",borderBottom:i<cmp.length-1?"1px solid "+C.border:"none"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10,flexWrap:"wrap",gap:8}}>
              <div><div style={{fontSize:mob?13:14,fontWeight:700,color:C.text,marginBottom:2}}>{c.name}</div><div style={{fontSize:11,color:C.sec}}>{c.type} · {c.seg}</div></div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}><span style={{fontSize:13,fontWeight:700,color:C.g}}>{c.rev}</span><Tag label={c.status}/></div>
            </div>
            <div style={{display:"flex",gap:mob?14:24}}>
              {[["Sent",c.sent,C.sec],["Opened",c.open,C.p],["Clicked",c.clicked,C.v],["Booked",c.booked,C.g],["Conv.",(c.sent>0?Math.round(c.booked/c.sent*100):0)+"%",C.a]].map(function(it){return(
                <div key={it[0]} style={{textAlign:"center"}}>
                  <div style={{fontSize:mob?15:18,fontWeight:800,color:it[2]}}>{it[1]}</div>
                  <div style={{fontSize:9,color:C.sec}}>{it[0]}</div>
                </div>
              );})}
            </div>
          </div>
        );})}
      </div>
      <button style={{display:"flex",alignItems:"center",gap:6,padding:"10px 18px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>
        <Ic n="ti-plus" size={14} style={{color:"#fff"}}/>New Campaign
      </button>
    </div>
  );
}

/* ── modal: new booking ──────────────────────────────────────────────────── */
function ModalBooking({onClose,mob}) {
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({client:"Thandi Nkosi",service:"Hair Colour + Cut",staff:"Ayesha K.",date:"2026-05-10",time:"10:00",deposit:"200"});
  function upd(k,v){setForm(function(f){return Object.assign({},f,{[k]:v});});}
  return(
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(249,244,251,0.97)",minHeight:"100vh",padding:mob?16:40}}>
      <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:16,padding:mob?20:28,width:mob?"100%":420,maxWidth:"100%",boxSizing:"border-box",boxShadow:C.shMd}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div><div style={{fontSize:16,fontWeight:800,color:C.text}}>New Booking</div><div style={{fontSize:11,color:C.sec}}>Step {step} of 3</div></div>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",padding:4,borderRadius:6}}><Ic n="ti-x" size={18} style={{color:C.sec}}/></button>
        </div>
        <div style={{display:"flex",gap:4,marginBottom:20}}>
          {[1,2,3].map(function(s){return <div key={s} style={{flex:1,height:3,borderRadius:4,background:step>=s?C.p:C.border}}/>;})}</div>

        {step===1&&<div>
          {[["Client","client",["Thandi Nkosi","Sarah Mitchell","Priya Pillay","Nomsa Dlamini","+ New Client"]],
            ["Service","service",["Hair Colour + Cut","Full Highlights","Classic Manicure","Gel Nails","Facial + Massage","Lash Extensions"]],
            ["Staff Member","staff",["Ayesha K.","Precious M.","Lindiwe Z.","Thabo S."]]
          ].map(function(it){return(
            <div key={it[1]} style={{marginBottom:14}}>
              <div style={{fontSize:12,color:C.sec,marginBottom:5,fontWeight:500}}>{it[0]}</div>
              <select value={form[it[1]]} onChange={function(e){upd(it[1],e.target.value);}} style={{width:"100%",background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"10px 12px",color:C.text,fontSize:13,outline:"none"}}>
                {it[2].map(function(o){return <option key={o} value={o}>{o}</option>;})}
              </select>
            </div>
          );})}
        </div>}

        {step===2&&<div>
          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Date</div>
            <input type="date" value={form.date} onChange={function(e){upd("date",e.target.value);}} style={{width:"100%",background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"10px 12px",color:C.text,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Time</div>
            <input type="time" value={form.time} onChange={function(e){upd("time",e.target.value);}} style={{width:"100%",background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"10px 12px",color:C.text,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div style={{background:C.pBg,border:"1px solid "+C.pLight,borderRadius:10,padding:14}}>
            <div style={{fontSize:11,color:C.p,fontWeight:700,marginBottom:8}}>Available for {form.staff}</div>
            {["09:00 — Available","10:00 — Available","11:00 — Booked","12:00 — Available","14:00 — Available"].map(function(s){return(
              <div key={s} style={{fontSize:12,padding:"5px 0",borderBottom:"1px solid "+C.pLight,color:s.includes("Booked")?C.sec:C.text,fontWeight:s.includes("Booked")?400:500}}>{s}</div>
            );})}
          </div>
        </div>}

        {step===3&&<div>
          <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:10,padding:14,marginBottom:14}}>
            {[["Client",form.client],["Service",form.service],["Staff",form.staff],["When",form.date+" at "+form.time]].map(function(it){return(
              <div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"6px 0",borderBottom:"1px solid "+C.border}}>
                <span style={{color:C.sec}}>{it[0]}</span><span style={{color:C.text,fontWeight:600}}>{it[1]}</span>
              </div>
            );})}
          </div>
          <div style={{marginBottom:14}}>
            <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Deposit Required (R)</div>
            <input type="number" value={form.deposit} onChange={function(e){upd("deposit",e.target.value);}} style={{width:"100%",background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"10px 12px",color:C.text,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div style={{background:C.gBg,border:"1px solid "+C.g+"30",borderRadius:9,padding:12,fontSize:12,color:C.g,display:"flex",alignItems:"center",gap:8}}>
            <Ic n="ti-check" size={14} style={{color:C.g,flexShrink:0}}/> WhatsApp confirmation auto-sent to {form.client}
          </div>
        </div>}

        <div style={{display:"flex",gap:10,marginTop:20}}>
          {step>1&&<button onClick={function(){setStep(function(s){return s-1;});}} style={{flex:1,padding:"10px",borderRadius:9,background:"transparent",border:"1px solid "+C.border,color:C.sec,fontSize:13,cursor:"pointer"}}>Back</button>}
          <button onClick={step<3?function(){setStep(function(s){return s+1;});}:onClose} style={{flex:2,padding:"10px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>
            {step<3?"Continue":"Confirm Booking"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── invoice detail view ─────────────────────────────────────────────────── */
function InvoiceDetail({inv,mob,onBack,onMarkPaid,onSend}) {
  var c=calcInv(inv);
  var statusColors={paid:[C.gBg,"#166534"],sent:[C.pDim,C.p],draft:[C.s3,C.sec],overdue:[C.rBg,C.r]};
  var sc=statusColors[inv.status]||[C.s3,C.sec];
  return(
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:10}}>
        <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",color:C.p,fontSize:13,fontWeight:600,cursor:"pointer",padding:0}}>
          <Ic n="ti-arrow-left" size={16} style={{color:C.p}}/> All Invoices
        </button>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {inv.status==="draft"&&<button onClick={onSend} style={{display:"flex",alignItems:"center",gap:5,padding:"8px 14px",borderRadius:8,background:C.pBg,border:"1px solid "+C.pLight,color:C.p,fontSize:12,fontWeight:600,cursor:"pointer"}}><Ic n="ti-send" size={13} style={{color:C.p}}/>Send to Client</button>}
          {(inv.status==="sent"||inv.status==="overdue")&&<button onClick={onMarkPaid} style={{display:"flex",alignItems:"center",gap:5,padding:"8px 14px",borderRadius:8,background:C.gBg,border:"1px solid "+C.g+"30",color:C.g,fontSize:12,fontWeight:600,cursor:"pointer"}}><Ic n="ti-circle-check" size={13} style={{color:C.g}}/>Mark as Paid</button>}
          <button style={{display:"flex",alignItems:"center",gap:5,padding:"8px 14px",borderRadius:8,background:C.s2,border:"1px solid "+C.border,color:C.sec,fontSize:12,fontWeight:600,cursor:"pointer"}}><Ic n="ti-download" size={13} style={{color:C.sec}}/>Download PDF</button>
        </div>
      </div>

      <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:14,padding:mob?20:40,maxWidth:720,margin:"0 auto",boxShadow:C.shMd}}>
        {/* header */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:32,flexWrap:"wrap",gap:16}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{width:36,height:36,borderRadius:9,background:"linear-gradient(135deg,"+C.p+",#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{color:"#fff",fontWeight:900,fontSize:18,letterSpacing:-1}}>F</span>
              </div>
              <div style={{fontSize:18,fontWeight:800,color:C.text}}>FlowDesk</div>
            </div>
            <div style={{fontSize:12,color:C.sec,lineHeight:1.6}}>Glow Beauty Studio<br/>123 Sandton Drive, Johannesburg<br/>info@glowbeauty.co.za · +27 11 555 0099<br/>VAT No: 4230187654</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:mob?24:32,fontWeight:900,color:C.text,letterSpacing:-1,lineHeight:1}}>INVOICE</div>
            <div style={{fontSize:15,color:C.p,fontWeight:800,marginTop:4}}>{inv.id}</div>
            <div style={{marginTop:10,display:"inline-block",padding:"4px 14px",borderRadius:20,background:sc[0],color:sc[1],fontSize:11,fontWeight:700,letterSpacing:0.5,textTransform:"uppercase"}}>{inv.status}</div>
          </div>
        </div>

        {/* bill to + dates */}
        <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr",gap:24,marginBottom:28,paddingBottom:24,borderBottom:"1px solid "+C.border}}>
          <div>
            <div style={{fontSize:10,color:C.sec,fontWeight:700,letterSpacing:0.8,marginBottom:8}}>BILL TO</div>
            <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:2}}>{inv.client}</div>
            <div style={{fontSize:12,color:C.sec,lineHeight:1.6}}>{inv.email}<br/>{inv.address}</div>
          </div>
          <div style={{textAlign:mob?"left":"right"}}>
            <div style={{fontSize:10,color:C.sec,fontWeight:700,letterSpacing:0.8,marginBottom:8}}>INVOICE DETAILS</div>
            {[["Issue Date",inv.date],["Due Date",inv.due],["Reference",inv.id]].map(function(it){return(
              <div key={it[0]} style={{display:"flex",justifyContent:mob?"flex-start":"flex-end",gap:16,fontSize:12,marginBottom:4}}>
                <span style={{color:C.sec,minWidth:80}}>{it[0]}</span>
                <span style={{color:C.text,fontWeight:600}}>{it[1]}</span>
              </div>
            );})}
          </div>
        </div>

        {/* line items */}
        <table style={{width:"100%",borderCollapse:"collapse",marginBottom:20}}>
          <thead>
            <tr style={{background:C.pBg}}>
              <th style={{textAlign:"left",padding:"10px 12px",fontSize:10,color:C.p,fontWeight:700,letterSpacing:0.6,borderRadius:"6px 0 0 6px"}}>DESCRIPTION</th>
              {!mob&&<th style={{textAlign:"center",padding:"10px 12px",fontSize:10,color:C.p,fontWeight:700,letterSpacing:0.6,width:60}}>QTY</th>}
              {!mob&&<th style={{textAlign:"right",padding:"10px 12px",fontSize:10,color:C.p,fontWeight:700,letterSpacing:0.6,width:100}}>RATE</th>}
              <th style={{textAlign:"right",padding:"10px 12px",fontSize:10,color:C.p,fontWeight:700,letterSpacing:0.6,borderRadius:"0 6px 6px 0",width:100}}>AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            {inv.items.map(function(item,i){return(
              <tr key={i} style={{borderBottom:"1px solid "+C.border}}>
                <td style={{padding:"12px 12px",fontSize:13,color:C.text,fontWeight:500}}>{item.desc}</td>
                {!mob&&<td style={{padding:"12px 12px",fontSize:12,color:C.sec,textAlign:"center"}}>{item.qty||1}</td>}
                {!mob&&<td style={{padding:"12px 12px",fontSize:12,color:C.sec,textAlign:"right"}}>R{Number(item.rate).toFixed(2)}</td>}
                <td style={{padding:"12px 12px",fontSize:13,color:C.text,fontWeight:700,textAlign:"right"}}>R{((item.qty||1)*item.rate).toFixed(2)}</td>
              </tr>
            );})}
          </tbody>
        </table>

        {/* totals */}
        <div style={{display:"flex",justifyContent:"flex-end",marginBottom:24}}>
          <div style={{minWidth:220}}>
            {[["Subtotal","R"+c.subtotal.toFixed(2),false],["VAT ("+inv.taxPct+"%)","R"+c.tax.toFixed(2),false]].map(function(it){return(
              <div key={it[0]} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"5px 0",borderBottom:"1px solid "+C.border}}>
                <span style={{color:C.sec}}>{it[0]}</span><span style={{color:C.text,fontWeight:600}}>{it[1]}</span>
              </div>
            );})}
            <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0 0",fontSize:mob?16:18}}>
              <span style={{color:C.text,fontWeight:700}}>Total Due</span>
              <span style={{color:C.p,fontWeight:900}}>R{c.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* notes */}
        {inv.notes&&<div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"12px 14px",marginBottom:24,fontSize:12,color:C.sec}}><span style={{fontWeight:600,color:C.text}}>Notes: </span>{inv.notes}</div>}

        {/* payment details */}
        <div style={{borderTop:"1px solid "+C.border,paddingTop:20}}>
          <div style={{fontSize:10,color:C.sec,fontWeight:700,letterSpacing:0.8,marginBottom:8}}>PAYMENT DETAILS</div>
          <div style={{fontSize:12,color:C.sec,lineHeight:1.8}}>
            Bank: First National Bank &nbsp;·&nbsp; Account: 62****8842 &nbsp;·&nbsp; Branch: 250655<br/>
            Reference: <span style={{color:C.text,fontWeight:600}}>{inv.id} — {inv.client}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── modal: create invoice ───────────────────────────────────────────────── */
function ModalCreateInvoice({mob,onClose,onCreate}) {
  var nextId="INV-00"+String(42+Math.floor(Math.random()*10));
  var today=new Date().toISOString().slice(0,10);
  var due=new Date(Date.now()+14*86400000).toISOString().slice(0,10);
  const [cl,setCl]=useState(INVOICE_CLIENTS[0].name);
  const [date,setDate]=useState("2026-05-09");
  const [dueDate,setDueDate]=useState("2026-05-23");
  const [items,setItems]=useState([{desc:"",qty:1,rate:""}]);
  const [taxPct,setTaxPct]=useState(15);
  const [notes,setNotes]=useState("");
  const [step,setStep]=useState(1);

  function addLine(){setItems(function(p){return p.concat({desc:"",qty:1,rate:""});});}
  function removeLine(i){setItems(function(p){return p.filter(function(_,j){return j!==i;});});}
  function updateLine(i,k,v){setItems(function(p){return p.map(function(it,j){return j===i?Object.assign({},it,{[k]:v}):it;});});}

  var clientObj=INVOICE_CLIENTS.find(function(c){return c.name===cl;})||INVOICE_CLIENTS[0];
  var sub=items.reduce(function(a,it){var r=parseFloat(it.rate)||0;var q=parseInt(it.qty)||1;return a+q*r;},0);
  var tax=Math.round(sub*taxPct/100*100)/100;
  var total=Math.round((sub+tax)*100)/100;

  function handleCreate(){
    var inv={
      id:nextId,client:cl,av:clientObj.av,email:clientObj.email,address:clientObj.address,
      date:date,due:dueDate,items:items.map(function(it){return{desc:it.desc,qty:parseInt(it.qty)||1,rate:parseFloat(it.rate)||0};}),
      taxPct:taxPct,notes:notes,status:"draft",
    };
    onCreate(inv);
  }

  var inputStyle={width:"100%",background:C.s2,border:"1px solid "+C.border,borderRadius:8,padding:"9px 11px",color:C.text,fontSize:12,outline:"none",boxSizing:"border-box"};

  return(
    <div style={{minHeight:"100vh",background:C.bg,padding:mob?16:40,boxSizing:"border-box"}}>
      <div style={{maxWidth:640,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div>
            <div style={{fontSize:17,fontWeight:800,color:C.text}}>New Invoice</div>
            <div style={{fontSize:11,color:C.sec}}>Step {step} of 3 &nbsp;·&nbsp; {nextId}</div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><Ic n="ti-x" size={18} style={{color:C.sec}}/></button>
        </div>

        <div style={{display:"flex",gap:4,marginBottom:24}}>
          {[1,2,3].map(function(s){return <div key={s} style={{flex:1,height:3,borderRadius:4,background:step>=s?C.p:C.border}}/>;})}</div>

        <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:14,padding:mob?18:28,boxShadow:C.sh}}>

          {/* step 1: client + dates */}
          {step===1&&(
            <div>
              <div style={{fontSize:12,fontWeight:700,color:C.sec,letterSpacing:0.5,marginBottom:16}}>CLIENT AND DATES</div>
              <div style={{marginBottom:14}}>
                <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Client</div>
                <select value={cl} onChange={function(e){setCl(e.target.value);}} style={Object.assign({},inputStyle,{fontSize:13})}>
                  {INVOICE_CLIENTS.map(function(c){return <option key={c.name} value={c.name}>{c.name}</option>;})}
                </select>
              </div>
              {cl&&(
                <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"10px 12px",marginBottom:14,fontSize:12,color:C.sec}}>
                  <div style={{fontWeight:600,color:C.text,marginBottom:2}}>{clientObj.email}</div>
                  <div>{clientObj.address}</div>
                </div>
              )}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
                <div>
                  <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Issue Date</div>
                  <input type="date" value={date} onChange={function(e){setDate(e.target.value);}} style={inputStyle}/>
                </div>
                <div>
                  <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Due Date</div>
                  <input type="date" value={dueDate} onChange={function(e){setDueDate(e.target.value);}} style={inputStyle}/>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <div>
                  <div style={{fontSize:12,color:C.sec,marginBottom:5}}>VAT Rate (%)</div>
                  <input type="number" value={taxPct} onChange={function(e){setTaxPct(parseFloat(e.target.value)||0);}} style={inputStyle}/>
                </div>
                <div>
                  <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Invoice Number</div>
                  <input value={nextId} readOnly style={Object.assign({},inputStyle,{color:C.sec})}/>
                </div>
              </div>
            </div>
          )}

          {/* step 2: line items */}
          {step===2&&(
            <div>
              <div style={{fontSize:12,fontWeight:700,color:C.sec,letterSpacing:0.5,marginBottom:16}}>LINE ITEMS</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 50px 90px 32px",gap:6,marginBottom:6}}>
                {["Description","Qty","Rate (R)",""].map(function(h){return <div key={h} style={{fontSize:10,fontWeight:600,color:C.sec}}>{h}</div>;})}
              </div>
              {items.map(function(it,i){return(
                <div key={i} style={{display:"grid",gridTemplateColumns:"1fr 50px 90px 32px",gap:6,marginBottom:6,alignItems:"center"}}>
                  <input value={it.desc} onChange={function(e){updateLine(i,"desc",e.target.value);}} placeholder="e.g. Balayage Full" style={inputStyle}/>
                  <input type="number" value={it.qty} min={1} onChange={function(e){updateLine(i,"qty",e.target.value);}} style={Object.assign({},inputStyle,{textAlign:"center"})}/> 
                  <input type="number" value={it.rate} onChange={function(e){updateLine(i,"rate",e.target.value);}} placeholder="0.00" style={Object.assign({},inputStyle,{textAlign:"right"})}/>
                  <button onClick={function(){removeLine(i);}} style={{width:28,height:28,borderRadius:7,border:"1px solid "+C.border,background:C.rBg,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
                    <Ic n="ti-x" size={12} style={{color:C.r}}/>
                  </button>
                </div>
              );})}
              <button onClick={addLine} style={{display:"flex",alignItems:"center",gap:6,marginTop:8,padding:"7px 14px",borderRadius:8,background:C.pBg,border:"1px solid "+C.pLight,color:C.p,fontSize:12,fontWeight:600,cursor:"pointer"}}>
                <Ic n="ti-plus" size={13} style={{color:C.p}}/> Add Line Item
              </button>
              <div style={{marginTop:16}}>
                <div style={{fontSize:12,color:C.sec,marginBottom:5}}>Notes (optional)</div>
                <textarea value={notes} onChange={function(e){setNotes(e.target.value);}} placeholder="Payment terms, references, special instructions…" style={Object.assign({},inputStyle,{resize:"vertical",minHeight:70,fontFamily:"inherit"})}/>
              </div>
              {/* live total */}
              <div style={{background:C.pBg,border:"1px solid "+C.pLight,borderRadius:10,padding:"12px 16px",marginTop:16}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{color:C.sec}}>Subtotal</span><span style={{color:C.text,fontWeight:600}}>R{sub.toFixed(2)}</span></div>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{color:C.sec}}>VAT ({taxPct}%)</span><span style={{color:C.text,fontWeight:600}}>R{tax.toFixed(2)}</span></div>
                <div style={{height:1,background:C.pLight,margin:"6px 0"}}/>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:14}}><span style={{color:C.p,fontWeight:700}}>Total</span><span style={{color:C.p,fontWeight:900}}>R{total.toFixed(2)}</span></div>
              </div>
            </div>
          )}

          {/* step 3: preview */}
          {step===3&&(
            <div>
              <div style={{fontSize:12,fontWeight:700,color:C.sec,letterSpacing:0.5,marginBottom:16}}>PREVIEW</div>
              <div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:10,padding:"14px 16px",marginBottom:16}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                  <div><div style={{fontSize:14,fontWeight:800,color:C.text}}>{cl}</div><div style={{fontSize:11,color:C.sec}}>{clientObj.email}</div></div>
                  <div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:800,color:C.p}}>{nextId}</div><div style={{fontSize:11,color:C.sec}}>Due {dueDate}</div></div>
                </div>
                {items.filter(function(it){return it.desc&&it.rate;}).map(function(it,i){return(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"5px 0",borderBottom:"1px solid "+C.border}}>
                    <span style={{color:C.text}}>{it.desc}</span>
                    <span style={{color:C.text,fontWeight:600}}>R{((it.qty||1)*it.rate).toFixed(2)}</span>
                  </div>
                );})}
                <div style={{display:"flex",justifyContent:"space-between",fontSize:14,paddingTop:10,marginTop:4}}>
                  <span style={{color:C.p,fontWeight:700}}>Total Due</span>
                  <span style={{color:C.p,fontWeight:900}}>R{total.toFixed(2)}</span>
                </div>
              </div>
              {notes&&<div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"10px 12px",fontSize:12,color:C.sec,marginBottom:16}}><span style={{fontWeight:600,color:C.text}}>Notes: </span>{notes}</div>}
              <div style={{background:C.gBg,border:"1px solid "+C.g+"30",borderRadius:9,padding:"10px 12px",fontSize:12,color:C.g,display:"flex",alignItems:"center",gap:8}}>
                <Ic n="ti-check" size={13} style={{color:C.g}}/> Invoice saved as Draft. Click "Create Invoice" to save — then send to client.
              </div>
            </div>
          )}
        </div>

        <div style={{display:"flex",gap:10,marginTop:16}}>
          {step>1&&<button onClick={function(){setStep(function(s){return s-1;});}} style={{flex:1,padding:"11px",borderRadius:9,background:"transparent",border:"1px solid "+C.border,color:C.sec,fontSize:13,cursor:"pointer",fontWeight:500}}>Back</button>}
          <button onClick={step<3?function(){setStep(function(s){return s+1;});}:handleCreate} style={{flex:2,display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"11px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>
            {step<3?"Continue →":<><Ic n="ti-file-invoice" size={14} style={{color:"#fff"}}/> Create Invoice</>}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── page: invoices ──────────────────────────────────────────────────────── */
function PageInvoices({mob}) {
  const [invoices,setInvoices]=useState(INIT_INVOICES);
  const [filter,setFilter]=useState("all");
  const [selected,setSelected]=useState(null);
  const [showCreate,setShowCreate]=useState(false);

  if(showCreate) return <ModalCreateInvoice mob={mob} onClose={function(){setShowCreate(false);}} onCreate={function(inv){setInvoices(function(p){return [inv].concat(p);});setShowCreate(false);}}/>;

  if(selected){
    var sinv=invoices.find(function(i){return i.id===selected;});
    if(sinv) return <InvoiceDetail
      inv={sinv} mob={mob}
      onBack={function(){setSelected(null);}}
      onMarkPaid={function(){setInvoices(function(p){return p.map(function(i){return i.id===selected?Object.assign({},i,{status:"paid"}):i;});});setSelected(null);}}
      onSend={function(){setInvoices(function(p){return p.map(function(i){return i.id===selected?Object.assign({},i,{status:"sent"}):i;});});}}
    />;
  }

  var shown=filter==="all"?invoices:invoices.filter(function(i){return i.status===filter;});
  var totalInv=invoices.reduce(function(a,i){return a+calcInv(i).total;},0);
  var totalPaid=invoices.filter(function(i){return i.status==="paid";}).reduce(function(a,i){return a+calcInv(i).total;},0);
  var outstanding=invoices.filter(function(i){return i.status==="sent";}).reduce(function(a,i){return a+calcInv(i).total;},0);
  var overdueAmt=invoices.filter(function(i){return i.status==="overdue";}).reduce(function(a,i){return a+calcInv(i).total;},0);

  var statusColors={paid:[C.gBg,"#166534"],sent:[C.pDim,C.p],draft:[C.s3,C.sec],overdue:[C.rBg,C.r]};

  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(4,1fr)",gap:mob?10:14,marginBottom:16}}>
        <KPI mob={mob} label="Total Invoiced" value={"R"+Math.round(totalInv).toLocaleString()} sub={invoices.length+" invoices"} color={C.p} iconName="ti-file-invoice"/>
        <KPI mob={mob} label="Total Paid" value={"R"+Math.round(totalPaid).toLocaleString()} sub={invoices.filter(function(i){return i.status==="paid";}).length+" invoices"} color={C.g} iconName="ti-circle-check"/>
        <KPI mob={mob} label="Outstanding" value={"R"+Math.round(outstanding).toLocaleString()} sub="Awaiting payment" color={C.a} iconName="ti-clock"/>
        <KPI mob={mob} label="Overdue" value={"R"+Math.round(overdueAmt).toLocaleString()} sub={invoices.filter(function(i){return i.status==="overdue";}).length+" invoices"} color={C.r} iconName="ti-alert-circle"/>
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,gap:10}}>
        <div style={{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto"}}>
          {[["all","All ("+invoices.length+")"],["draft","Draft"],["sent","Sent"],["paid","Paid"],["overdue","Overdue"]].map(function(it){return(
            <button key={it[0]} onClick={function(){setFilter(it[0]);}} style={{padding:"6px 14px",borderRadius:20,border:"1px solid "+(filter===it[0]?C.p:C.border),background:filter===it[0]?C.pBg:"transparent",color:filter===it[0]?C.p:C.sec,fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>{it[1]}</button>
          );})}
        </div>
        <button onClick={function(){setShowCreate(true);}} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:9,background:C.p,border:"none",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>
          <Ic n="ti-plus" size={14} style={{color:"#fff"}}/>New Invoice
        </button>
      </div>

      <div style={{background:C.s1,border:"1px solid "+C.border,borderRadius:12,overflow:"hidden",boxShadow:C.sh}}>
        {shown.length===0&&<div style={{padding:"32px 20px",textAlign:"center",color:C.sec,fontSize:13}}>No invoices in this filter.</div>}
        {shown.map(function(inv,i){
          var c=calcInv(inv);
          var sc=statusColors[inv.status]||[C.s3,C.sec];
          return(
            <div key={inv.id} onClick={function(){setSelected(inv.id);}} style={{display:"flex",gap:mob?10:14,alignItems:"center",padding:mob?"12px 14px":"14px 20px",borderBottom:i<shown.length-1?"1px solid "+C.border:"none",cursor:"pointer",background:"transparent"}}>
              <Av i={inv.av} size={mob?36:38}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2,flexWrap:"wrap"}}>
                  <div style={{fontSize:13,fontWeight:700,color:C.text}}>{inv.client}</div>
                  <div style={{fontSize:11,color:C.mut,fontFamily:"monospace"}}>{inv.id}</div>
                </div>
                <div style={{fontSize:11,color:C.sec}}>
                  {mob?("Due "+inv.due):(inv.items.map(function(it){return it.desc;}).join(", "))}
                </div>
                {!mob&&<div style={{fontSize:10,color:C.mut,marginTop:2}}>Issued {inv.date} &nbsp;·&nbsp; Due {inv.due}</div>}
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontSize:mob?14:15,fontWeight:800,color:C.text,marginBottom:4}}>R{c.total.toLocaleString()}</div>
                <span style={{fontSize:10,fontWeight:700,padding:"2px 9px",borderRadius:20,background:sc[0],color:sc[1]}}>{inv.status}</span>
              </div>
              <Ic n="ti-chevron-right" size={14} style={{color:C.mut,flexShrink:0}}/>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── app shell ───────────────────────────────────────────────────────────── */
export default function App() {
  useTabler();
  const w=useW();
  const mob=w<640;
  const hasSidebar=w>=900;
  const [section,setSection]=useState("dashboard");
  const [role,setRole]=useState("business");
  const [showNew,setShowNew]=useState(false);

  if(showNew) return <ModalBooking mob={mob} onClose={function(){setShowNew(false);}}/>;

  function renderPage(){
    if(section==="dashboard"&&role==="business") return <PageDashBiz mob={mob} setSection={setSection}/>;
    if(section==="dashboard"&&role==="platform") return <PageDashPlatform mob={mob}/>;
    if(section==="bookings") return <PageBookings mob={mob} onNew={function(){setShowNew(true);}}/>;
    if(section==="clients") return <PageClients mob={mob}/>;
    if(section==="payments") return <PagePayments mob={mob}/>;
    if(section==="invoices") return <PageInvoices mob={mob}/>;
    if(section==="whatsapp") return <PageWhatsApp mob={mob}/>;
    if(section==="marketing") return <PageMarketing mob={mob}/>;
    return null;
  }
  var curLabel=(NAV_ITEMS.find(function(n){return n.id===section;})||{}).label||"";

  return(
    <div style={{display:"flex",minHeight:"100vh",background:C.bg,color:C.text,fontFamily:"'Inter','Segoe UI',sans-serif"}}>

      {/* ── desktop sidebar ────────────────────────────────────────────── */}
      {hasSidebar&&(
        <div style={{width:220,flexShrink:0}}>
          <div style={{position:"sticky",top:0,height:"100vh",background:C.s1,borderRight:"1px solid "+C.border,display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"1px 0 4px rgba(190,24,93,0.05)"}}>
            <div style={{padding:"18px 18px 14px",borderBottom:"1px solid "+C.border}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                <div style={{width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,"+C.p+",#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{color:"#fff",fontWeight:900,fontSize:17,letterSpacing:-1}}>F</span>
                </div>
                <div><div style={{fontWeight:800,fontSize:16,color:C.text,letterSpacing:-0.5}}>FlowDesk</div><div style={{fontSize:10,color:C.sec}}>Glow Beauty Studio</div></div>
              </div>
              <div style={{background:C.s2,borderRadius:9,padding:3,border:"1px solid "+C.border,display:"flex"}}>
                {[["business","Business"],["platform","Platform"]].map(function(it){return(
                  <button key={it[0]} onClick={function(){setRole(it[0]);setSection("dashboard");}} style={{flex:1,padding:"6px 4px",borderRadius:7,border:"none",background:role===it[0]?C.p:"transparent",color:role===it[0]?"#fff":C.sec,fontSize:10,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>
                    {it[0]==="platform"&&<Ic n="ti-crown" size={10} style={{color:role===it[0]?"#fff":C.sec}}/>}{it[1]}
                  </button>
                );})}
              </div>
            </div>
            <nav style={{flex:1,padding:"10px 10px",display:"flex",flexDirection:"column",gap:2}}>
              {NAV_ITEMS.map(function(item){
                var act=section===item.id;
                return(
                  <button key={item.id} onClick={function(){setSection(item.id);}} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:9,border:"none",background:act?C.pBg:"transparent",color:act?C.p:C.sec,fontSize:13,fontWeight:act?600:400,cursor:"pointer",textAlign:"left",borderLeft:"2px solid "+(act?C.p:"transparent"),transition:"all 0.15s"}}>
                    <Ic n={item.icon} size={16} style={{color:act?C.p:C.sec}}/>
                    <span style={{flex:1}}>{item.label}</span>
                    {item.badge&&<span style={{background:C.p,color:"#fff",fontSize:9,fontWeight:800,padding:"2px 6px",borderRadius:10}}>{item.badge}</span>}
                  </button>
                );
              })}
            </nav>
            <div style={{padding:"12px 14px",borderTop:"1px solid "+C.border}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <Av i="AO" size={30}/>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:600,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{role==="business"?"Ayasha Owner":"Platform Admin"}</div>
                  <div style={{fontSize:10,color:C.sec}}>{role==="business"?"Business Owner":"Super Admin"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── main ──────────────────────────────────────────────────────── */}
      <div style={{flex:1,minWidth:0}}>
        <div style={{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,0.92)",backdropFilter:"blur(12px)",borderBottom:"1px solid "+C.border,padding:mob?"0 14px":"0 24px",display:"flex",alignItems:"center",height:mob?48:52,gap:10}}>
          {!hasSidebar&&(
            <div style={{display:"flex",alignItems:"center",gap:8,marginRight:4}}>
              <div style={{width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,"+C.p+",#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{color:"#fff",fontWeight:900,fontSize:14,letterSpacing:-1}}>F</span>
              </div>
              {!mob&&<span style={{fontWeight:800,fontSize:14,color:C.text}}>FlowDesk</span>}
            </div>
          )}
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:mob?13:14,fontWeight:700,color:C.text}}>{curLabel}</div>
            {!mob&&<div style={{fontSize:10,color:C.sec}}>Saturday, 9 May 2026{role==="platform"?" · Platform View":""}</div>}
          </div>
          {!hasSidebar&&(
            <div style={{background:C.s2,borderRadius:8,padding:3,border:"1px solid "+C.border,display:"flex",flexShrink:0}}>
              {[["business","Biz"],["platform",""]].map(function(it){return(
                <button key={it[0]} onClick={function(){setRole(it[0]);setSection("dashboard");}} style={{padding:"5px 9px",borderRadius:6,border:"none",background:role===it[0]?C.p:"transparent",color:role===it[0]?"#fff":C.sec,fontSize:10,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>
                  {it[0]==="platform"&&<Ic n="ti-crown" size={11} style={{color:role===it[0]?"#fff":C.sec}}/>}{it[1]||"Platform"}
                </button>
              );})}
            </div>
          )}
          {!mob&&<div style={{background:C.s2,border:"1px solid "+C.border,borderRadius:9,padding:"7px 12px",display:"flex",alignItems:"center",gap:6,width:160}}>
            <Ic n="ti-search" size={13} style={{color:C.sec}}/><span style={{fontSize:12,color:C.mut}}>Search…</span>
          </div>}
          <button style={{width:mob?32:36,height:mob?32:36,borderRadius:9,background:C.s2,border:"1px solid "+C.border,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,position:"relative"}}>
            <Ic n="ti-bell" size={15} style={{color:C.sec}}/>
            <div style={{position:"absolute",top:6,right:6,width:6,height:6,borderRadius:"50%",background:C.p,border:"2px solid #fff"}}/>
          </button>
          <div style={{width:mob?32:36,height:mob?32:36,borderRadius:9,background:C.pDim,border:"1px solid "+C.pLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:C.p,cursor:"pointer",flexShrink:0}}>AO</div>
        </div>

        {!hasSidebar&&(
          <div style={{background:C.s1,borderBottom:"1px solid "+C.border,display:"flex",overflowX:"auto",boxShadow:"0 1px 3px rgba(0,0,0,0.04)"}}>
            {NAV_ITEMS.map(function(item){
              var act=section===item.id;
              return(
                <button key={item.id} onClick={function(){setSection(item.id);}} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:mob?"8px 12px":"10px 16px",border:"none",borderBottom:"2px solid "+(act?C.p:"transparent"),background:"transparent",color:act?C.p:C.sec,fontSize:mob?9:12,fontWeight:act?700:400,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,position:"relative",transition:"all 0.15s"}}>
                  <Ic n={item.icon} size={mob?18:16} style={{color:act?C.p:C.sec}}/>
                  {!mob&&item.label}
                  {mob&&<span style={{fontSize:8,marginTop:1}}>{item.label}</span>}
                  {item.badge&&<span style={{position:"absolute",top:4,right:4,width:14,height:14,background:C.p,color:"#fff",fontSize:8,fontWeight:800,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>{item.badge}</span>}
                </button>
              );
            })}
          </div>
        )}

        <div style={{padding:mob?14:24}}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
 