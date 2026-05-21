import { Link } from "react-router-dom";
import Styles from "./TableDashboard.module.css";
function TableDashboard({ btnTxt, title, data = [], headers = [], renderRow }) {
  return (
    <div className={`container ${Styles.tableDashboard}`}>
      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold text-dark">{title}</h3>
        <Link to="add" className="btn btn-primary px-4 rounded-pill">
          <i className="fa-solid fa-plus me-2"></i>
          {btnTxt}
        </Link>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            {headers.map((header, index) => (
              <th key={index} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.id || index}>
              <th scope="row">{index + 1}</th>
              {renderRow(item, index)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableDashboard;
