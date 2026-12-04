import { Search, Bell, ChevronDown, Menu } from "lucide-react";
export default function Topbar({ onMenu, onNavigate }) {
  return <header className="topbar"><button className="mobile-menu icon-button" onClick={onMenu}><Menu size={19}/></button><div className="breadcrumb">Wildlife Protection <span>/</span> <b>Monitoring workspace</b></div><div className="top-actions"><label className="search-box"><Search size={16}/><input placeholder="Search reports, locations..." /></label><button className="icon-button top-bell" onClick={() => onNavigate("Alerts")} aria-label="Open alerts"><Bell size={18}/><i/></button><div className="profile"><div className="avatar">WO</div><div><strong>Wildlife Officer</strong><span>Demo workspace</span></div><ChevronDown size={15}/></div></div></header>;
}
