import ChefTable from "../components/ChefTable";
import OurServices from "../components/OurServices";
import WelcomeSection from "../components/WelcomSection";
import "./servicepage.css";

function ServicePage() {
  return (
    <>
      <div className="servicepage-section">
        <WelcomeSection />
      </div>

      <div className="servicepage-section">
        <OurServices />
      </div>

      <div className="servicepage-section">
        <ChefTable />
      </div>
    </>
  );
}

export default ServicePage;


