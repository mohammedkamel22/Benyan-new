import { useState } from "react";
import logo from "../../assets/img/Navlogo.png";
import "./Navbar.css";
import UK from "/UK.svg";
import EG from "/EG.svg";
const Navbar = () => {
  const [Lang, setLang] = useState("Ar"); 
  return (
    <>
      <nav className="navbar flex justify-evenly items-center" role="navigation" aria-label="main navigation" dir={Lang === "En" ? "ltr" : "rtl"}>
        <div>
          <img src={logo} alt="Company Logo" className="logo" />
        </div>
        <div>
          <ul className="nav-links flex gap-6 items-center text-lg font-medium ">
            <li>
              <a href="#">{Lang === "En" ? "Home" : "الرئيسية"}</a>
            </li>
            <li>
              <a href="#">{Lang === "En" ? "Developers" : "المطورين"}</a>
            </li>
            <li>
              <a href="#">{Lang === "En" ? "Real Estate" : "العقاريين"}</a>
            </li>
            <li>
              <a href="#">{Lang === "En" ? "Projects" : "المشروعات"}</a>
            </li>
            <li>
              <a href="#">{Lang === "En" ? "Project Comparison" : "مقارنة المشروعات"}</a>
            </li>
            <li>
              <a href="#">{Lang === "En" ? "Favorites" : "المفضلات"}</a>
            </li>
            <li>
              <a href="#">{Lang === "En" ? "More" : "أنظر المزيد"}</a>
            </li>
          </ul>
        </div>  
        <div className="lang-switcher flex items-center gap-2">
          <button className="En-btn" onClick={() => setLang("En")}>En</button>
          <span>/</span>
          <button className="Ar-btn" onClick={() => setLang("Ar")}>Ar</button>
          <img src={Lang === "En" ? UK : EG} alt={Lang === "En" ? "UK Flag" : "Egypt Flag"} />
        </div>
      </nav>
    </>
  );};

export default Navbar;
