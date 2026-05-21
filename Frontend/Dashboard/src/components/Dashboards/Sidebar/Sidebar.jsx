import { NavLink } from "react-router-dom";
import Styles from "./Sidebar.module.css";
import { useState } from "react";

const Sidebar = ({ showChangeBadge }) => {
  const links = [
    {
      name: "Status",
      icon: "fa-chart-line",
      title: "Status",
      path: "",
    },
    {
      name: "User Management",
      icon: "fa-users",
      title: "User Management",
      path: "users",
    },
    {
      name: "Project Management",
      icon: "fa-building",
      title: "Project Management",
      path: "projects",
    },
    {
      name: "Developers Management",
      icon: "fa-building",
      title: "Developers Management",
      path: "developers",
    },
    {
      name: "CMS",
      icon: "fa-globe",
      title: "CMS",
      path: "cms",
    },
    {
      name: "Live Chat",
      icon: "fa-message",
      title: "Live Chat",
      path: "liveChat",
    },
  ];

  return (
    <>
      <aside
        className={` ${Styles.sidebar} min-vh-100 py-4`}
        aria-label="Sidebar"
      >
        <div className="px-4 fw-semibold fs-4 mb-3">Dashboard</div>
        <nav>
          {links.map((item, index) => (
            <NavLink
              to={item.path}
              key={index}
              // className={`${Styles.navItem} py-4 px-3 d-flex align-items-center gap-3 position-relative`}
              className={({ isActive }) =>
                `${Styles.navItem} py-4 px-3 d-flex align-items-center gap-3 position-relative
    ${isActive ? "active" : ""}
    ${isActive && showChangeBadge ? "showBadge" : ""}`
              }
            >
              {/* <div class="">
                <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle">
                  <span class="visually-hidden">New alerts</span>
                </span>
              </div> */}
              <i className={`fa-solid ${item.icon} fs-5`}></i>
              <span className={`${Styles.linkTitle} fs-5`}>{item.title}</span>
              {/* <span className={`${Styles.badgeSpan} `}>
                <span className="">New alerts</span>
              </span> */}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
