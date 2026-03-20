import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Cpu, HardDrive, Layers, ShieldAlert } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
// import { LogOut } from "lucide-react";

export default function MainLayout() {
    const [openCPU, setOpenCPU] = useState(true);
    const [openDisk, setOpenDisk] = useState(false);
    const [openPage, setOpenPage] = useState(false);
    const [openDeadlock, setOpenDeadlock] = useState(false);
    const [selectedAlgo, setSelectedAlgo] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/", { replace: true });
    };

    return (
        <div className="app-container">

            <div className="sidebar">
                <h2 className="logo">OS Simulator</h2>

                {/* CPU */}
                <div>
                    <p className="menu-title" onClick={() => setOpenCPU(!openCPU)}>
                        <Cpu size={16} /> CPU Scheduling
                    </p>
                    {openCPU && (
                        <div className="submenu">
                            <NavLink to="/dashboard/cpu?algo=FCFS" className={() => location.search.includes("algo=FCFS") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("FCFS")} >FCFS</NavLink>
                            <NavLink to="/dashboard/cpu?algo=SJF" className={() => location.search.includes("algo=SJF") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("SJF")}>SJF</NavLink>
                            <NavLink to="/dashboard/cpu?algo=SRTF" className={() => location.search.includes("algo=SRTF") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("SRTF")}>SRTF</NavLink>
                            <NavLink to="/dashboard/cpu?algo=RR" className={() => location.search.includes("algo=RR") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("RR")}>Round Robin</NavLink>
                            <NavLink to="/dashboard/cpu?algo=P_NP" className={() => location.search.includes("algo=P_NP") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("P_NP")}>Priority (NP)</NavLink>
                            <NavLink to="/dashboard/cpu?algo=P_Pr" className={() => location.search.includes("algo=P_Pr") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("p_Pr")}> Priority(P)</NavLink >
                        </div >
                    )}
                </div >

                {/* Disk */}
                < div >
                    <p className="menu-title" onClick={() => setOpenDisk(!openDisk)}>
                        <HardDrive size={16} /> Disk Scheduling
                    </p>

                    {
                        openDisk && (
                            <div className="submenu">
                                <NavLink to="/dashboard/disk?algo=dFCFS" className={() => location.search.includes("algo=dFCFS") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("dFCFS")}>FCFS</NavLink>
                                <NavLink to="/dashboard/disk?algo=SSTF" className={() => location.search.includes("algo=SSTF") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("SSTF")}> SSTF</NavLink >
                                <NavLink to="/dashboard/disk?algo=SCAN" className={() => location.search.includes("algo=SCAN") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("SCAN")}> SCAN</NavLink >
                                <NavLink to="/dashboard/disk?algo=CSCAN" className={() => location.search.includes("algo=CSCAN") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("CSCAN")}> C - SCAN</NavLink >
                            </div >
                        )
                    }
                </div >

                {/* Page */}
                < div >
                    <p className="menu-title" onClick={() => setOpenPage(!openPage)}>
                        <Layers size={16} /> Page Replacement
                    </p>

                    {
                        openPage && (
                            <div className="submenu">
                                <NavLink to="/dashboard/page?algo=FIFO" className={() => location.search.includes("algo=FIFO") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("FIFO")}>FIFO</NavLink>
                                <NavLink to="/dashboard/page?algo=LRU" className={() => location.search.includes("algo=LRU") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("LRU")}> LRU</NavLink >
                                <NavLink to="/dashboard/page?algo=Optimal" className={() => location.search.includes("algo=Optimal") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("Optimal")}> Optimal</NavLink >
                            </div >
                        )
                    }
                </div >

                {/* Deadlock */}
                < div >
                    <p className="menu-title" onClick={() => setOpenDeadlock(!openDeadlock)}>
                        <ShieldAlert size={16} /> Deadlock
                    </p>

                    {
                        openDeadlock && (
                            <div className="submenu">
                                <NavLink to="/dashboard/deadlock?algo=banker" className={() => location.search.includes("algo=banker") ? "nav-item active" : "nav-item"} onClick={() => setSelectedAlgo("banker")}>Banker’s Algorithm</NavLink>
                            </div >
                        )
                    }
                </div >

            </div >

            <div className="main-content">
                {/* <div className="sidebar-footer">
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </div> */}
                <Outlet context={{ selectedAlgo }} />
            </div>

        </div >
    );
}