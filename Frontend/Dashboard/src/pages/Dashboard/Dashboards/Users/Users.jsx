import Styles from "./Users.module.css";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import * as yup from "yup";
import TableDashboard from "./../../../../components/Ui/TableDashboard/TableDashboard";

const Users = () => {
  const [users, setUsers] = useState([]);

  const addUser = (newUser) => {
    setUsers([...users, { id: users.length + 1, ...newUser }]);
  };

  const userHeaders = ["First Name", "Last Name", "Username"];
  
  const renderUserRow = (user) => (
    <>
      <td>{user.firstName}</td>
      <td>{user.lastName}</td>
      <td>{user.username}</td>
    </>
  );

  const userFormFields = [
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
      name: "username",
      label: "Username",
      type: "text",
      md: 12,
    },
  ];

  const userInitialValues = {
    firstName: "",
    lastName: "",
    username: "",
  };

  const userValidationSchema = yup.object().shape({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    username: yup.string().required("Username is required"),
  });

  return (
    <div className={`${Styles.users}`}>
      <div className="container">
        <div className="row">
          <div className="col-md-7">
            <div className="list-group shadow-sm border-0">
              <TableDashboard
                btnTxt="Add New User"
                title="Users"
                data={users}
                headers={userHeaders}
                renderRow={renderUserRow}
              />
            </div>
          </div>
          <div className="col-md-5">
            <Outlet
              context={{
                formTitle: "Add New User",
                formFields: userFormFields,
                initialValues: userInitialValues,
                validationSchema: userValidationSchema,
                onAdd: addUser,
                submitText: "Add User",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
