import Styles from "./Projects.module.css";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import * as yup from "yup";

import TableDashboard from "./../../../../components/Ui/TableDashboard/TableDashboard";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  const addProject = (newProject) => {
    setProjects([...projects, { id: projects.length + 1, ...newProject }]);
  };
  const projectHeaders = ["Project Name", "Deadline", "Budget", "Status"];

  const renderProjectRow = (project) => (
    <>
      <td>{project.name}</td>
      <td>{project.deadline}</td>
      <td>{project.budget}</td>
      <td>
        <span
          className={`badge ${project.status === "Pending" ? "bg-warning" : project.status === "In Progress" ? "bg-primary" : "bg-success"}`}
        >
          {project.status}
        </span>
      </td>
    </>
  );

  const projectFormFields = [
    {
      name: "name",
      label: "Project Name",
      type: "text",
      md: 12,
    },
    {
      name: "deadline",
      label: "Deadline",
      type: "date",
      md: 12,
    },
    {
      name: "budget",
      label: "Budget",
      type: "text",
      md: 12,
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      md: 12,
      options: [
        { label: "Pending", value: "Pending" },
        { label: "In Progress", value: "In Progress" },
        { label: "Completed", value: "Completed" },
      ],
    },
  ];

  const projectInitialValues = {
    name: "",
    deadline: "",
    budget: 0,
    status: "",
  };

  const projectValidationSchema = yup.object().shape({
    name: yup.string().required("Project name is required"),
    deadline: yup.string().required("Deadline is required"),
    budget: yup.number().required("Budget is required").positive("Budget must be positive").typeError("Budget must be a number"),
    status: yup.string().required("Status is required"),
  });

  return (
    <div className={`${Styles.projects}`}>
      <div className="container">
        <div className="row">
          <div className="col-md-7">
            <div className="list-group shadow-sm border-0">
              <TableDashboard
                btnTxt="Add New Project"
                title="Projects"
                data={projects}
                headers={projectHeaders}
                renderRow={renderProjectRow}
              />
            </div>
          </div>
          <div className="col-md-5">
            <Outlet
              context={{
                formTitle: "Add New Project",
                formFields: projectFormFields,
                initialValues: projectInitialValues,
                validationSchema: projectValidationSchema,
                onAdd: addProject,
                submitText: "Add Project",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
