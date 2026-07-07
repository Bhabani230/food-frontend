import "./GuestInfo.css";

const GuestInfo = () => {
  return (
    <section className="guest-info">
      <div className="guest-info-container">

        <div className="guest-content">
          <h2>
            A little information
            <br />
            for our valuable guest
          </h2>

          <p>
            At place, we believe that dining is not just about food, but
            also about the overall experience. Our staff is renowned for
            their warmth and dedication, striving to make every visit an
            unforgettable one.
          </p>

          <div className="stats-grid">

            <div className="stat-card">
              <h3>3</h3>
              <span>Locations</span>
            </div>

            <div className="stat-card">
              <h3>1995</h3>
              <span>Founded</span>
            </div>

            <div className="stat-card">
              <h3>65+</h3>
              <span>Staff Members</span>
            </div>

            <div className="stat-card">
              <h3>100%</h3>
              <span>Satisfied Customers</span>
            </div>

          </div>
        </div>

        <div className="guest-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
            alt="Food Preparation"
          />
        </div>

      </div>
    </section>
  );
};

export default GuestInfo;