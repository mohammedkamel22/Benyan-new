import Styles from "./Developers.module.css";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import * as yup from "yup";

import TableDashboard from "./../../../../components/Ui/TableDashboard/TableDashboard";

const Developers = () => {
  const [developers, setDevelopers] = useState([]);

  const addDeveloper = (newDeveloper) => {
    setDevelopers([
      ...developers,
      { id: developers.length + 1, ...newDeveloper },
    ]);
  };

  const developerHeaders = ["First Name", "Last Name", "Specialization"];

  const renderDeveloperRow = (developer) => (
    <>
      <td>{developer.firstName}</td>
      <td>{developer.lastName}</td>
      <td>{developer.specialization}</td>
    </>
  );

  const developerFormFields = [
    {
      name: "firstName",
      label: "First Name",
      type: "text",
      md: 6,
    },
    {
      name: "lastName",
      label: "Last Name",
      type: "text",
      md: 6,
    },
    {
      name: "specialization",
      label: "Specialization",
      type: "select",
      md: 12,
        options: [
        { label: "Frontend", value: "Frontend" },
        { label: "Backend", value: "Backend" },
        { label: "FullStack", value: "FullStack" },
        { label: "DevOps", value: "DevOps" },
      ],
    },
  ];

  const developerInitialValues = {
    firstName: "",
    lastName: "",
    specialization: "",
  };

  const developerValidationSchema = yup.object().shape({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    specialization: yup.string().required("Specialization is required"),
  });

  return (
    <div className={`${Styles.developers}`}>
      <div className="container">
        <div className="row">
          <div className="col-md-7">
            <div className="list-group shadow-sm border-0">
              <TableDashboard
                btnTxt="Add New Developer"
                title="Developers"
                data={developers}
                headers={developerHeaders}
                renderRow={renderDeveloperRow}
              />
            </div>
          </div>

          <div className="col-md-5">
            <Outlet
              context={{
                formTitle: "Add New Developer",
                formFields: developerFormFields,
                initialValues: developerInitialValues,
                validationSchema: developerValidationSchema,
                onAdd: addDeveloper,
                submitText: "Add Developer",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Developers;
