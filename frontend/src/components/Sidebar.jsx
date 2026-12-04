import { Shield, LayoutDashboard, FileWarning, RadioTower, Bell, Satellite, MessageCircle, Leaf, Github } from "lucide-react";

const items = [
  ["Overview", LayoutDashboard], ["Incident reports", FileWarning], ["IoT monitoring", RadioTower], ["Alerts", Bell], ["Satellite watch", Satellite], ["AI assistant", MessageCircle]
];
export default function Sidebar({ active, onNavigate }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><Shield size={21} /></div><div><strong>WildGuard</strong><span>PROTECTION NETWORK</span></div></div>
    <div className="workspace-label">WORKSPACE</div>
    <nav>{items.map(([label, Icon]) => <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => onNavigate(label)}><Icon size={18}/><span>{label}</span>{label === "Alerts" && <i className="nav-dot"/>}</button>)}</nav>
    <div className="sidebar-bottom"><div className="sidebar-tip"><Leaf size={18}/><strong>Every report matters.</strong><p>Help protect wildlife by sharing verified information safely.</p></div><div className="project-tag">GROUP 11 · UNIVERSITY PROJECT</div></div>
  </aside>;
}
