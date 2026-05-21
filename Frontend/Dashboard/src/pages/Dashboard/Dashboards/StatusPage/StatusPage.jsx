// import Status from "";
import Styles from "./StatusPage.module.css";
import Status from '../../../../components/Dashboards/Status/Status';

const StatusPage = () => {
    return (
        <div className={Styles.statusPage}>
            <h1>StatusPage</h1>
            <Status />
        </div>
    );
}

export default StatusPage;
