import { useState } from "react";
import { Leaf, X } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Overview from "./pages/Overview.jsx";
import Reports from "./pages/Reports.jsx";
import NewReport from "./pages/NewReport.jsx";
import IoT from "./pages/IoT.jsx";
import Alerts from "./pages/Alerts.jsx";
import SatelliteWatch from "./pages/Satellite.jsx";
import Chatbot from "./pages/Chatbot.jsx";

export default function App(){
 const [active,setActive]=useState("Overview"); const [notice,setNotice]=useState(null); const [sidebarOpen,setSidebarOpen]=useState(false);
 const notify=(message,type="success")=>{setNotice({message,type});window.clearTimeout(window.__wildToast);window.__wildToast=window.setTimeout(()=>setNotice(null),3600);};
 const navigate=(page)=>{setActive(page);setSidebarOpen(false);};
 let page;
 if(active==="Overview") page=<Overview onNavigate={navigate}/>;
 else if(active==="Incident reports") page=<Reports onNewReport={()=>navigate("New report")} notify={notify}/>;
 else if(active==="New report") page=<NewReport onBack={()=>navigate("Incident reports")} notify={notify} onSubmitted={()=>navigate("Incident reports")}/>;
 else if(active==="IoT monitoring") page=<IoT notify={notify}/>;
 else if(active==="Alerts") page=<Alerts notify={notify}/>;
 else if(active==="Satellite watch") page=<SatelliteWatch notify={notify}/>;
 else page=<Chatbot notify={notify}/>;
 return <div className="app-shell"><div className={`sidebar-wrap ${sidebarOpen?"show":""}`}><Sidebar active={active} onNavigate={navigate}/><button className="sidebar-close" onClick={()=>setSidebarOpen(false)}><X size={18}/></button></div><div className="main-area"><Topbar onMenu={()=>setSidebarOpen(true)} onNavigate={navigate}/><main className="page-content">{page}<footer className="footer"><span><Leaf size={14}/> Built for wildlife protection · Group 11</span><span>Development prototype · Verify all alerts</span></footer></main></div>{notice&&<div className={`toast ${notice.type}`}>{notice.type==="error"?"Attention":"Success"}<span>{notice.message}</span></div>}</div>
}
