import logo from "../../../assets/img/Navlogo.png";
import Style from "./Navbar.module.css";
import { IoMdNotifications } from "react-icons/io";
import { MdArrowDropDown } from "react-icons/md";

const Navbar = () => {
  
  return (
    <>
      <nav
        className="navbar flex justify-between items-center "
        role="navigation"
        aria-label="main navigation"
      >
        <div className="items-start ml-16">
          <img src={logo} alt="Company Logo" className={Style.logo} />
        </div>
        <div className="flex gap-10 items-end mr-16">
          <IoMdNotifications />
          <div className="flex gap-4 items-center">
            <h3>Super admin</h3>
            <MdArrowDropDown />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
