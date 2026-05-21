import Styles from "./Status.module.css";
import CardStatus from "../../Ui/CardStatus/CardStatus";
const Status = () => {
  return (
    <section className={Styles.status}>
      {/* talwind */}
      {/* <div className="container mx-auto px-4">
                <div className="grid grid-cols-12 gap-4">
                    
                    <div className="col-span-12 md:col-span-3">test</div>
                    <div className="col-span-12 md:col-span-3">test</div>
                    <div className="col-span-12 md:col-span-3">test</div>
                    <div className="col-span-12 md:col-span-3">test</div>
                
                </div>
            </div> */}

      {/* bootstrap */}
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-3">
            <CardStatus counter="120" title="Projects" icon="fa-solid fa-building" />
          </div>

          <div className="col-12 col-md-3">
            <CardStatus counter="150" title="Users" icon="fa-solid fa-users" />
          </div>
          <div className="col-12 col-md-3">
            <CardStatus counter="200" title="Developers" icon="fa-solid fa-building" />
          </div>
          <div className="col-12 col-md-3">
            <CardStatus counter="50" title="Blogs" icon="fa-solid fa-blog" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Status;
