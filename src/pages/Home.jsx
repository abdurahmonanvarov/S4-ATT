import React from "react";
import MenyoLinks from "../components/MenyoLinks";

function Home() {
  return (
    <section className="home-container container">
      <div className="home-content">
        <h1 className="home-title">
          <span>Hush kelibsiz</span>
          <span>Bizning test bolimimizga</span>
        </h1>
        <p>Qani omad hammasini ishlay olasiz!</p>
      </div>
      <div className="home-nov-list">
        <MenyoLinks />
      </div>
    </section>
  );
}

export default Home;
