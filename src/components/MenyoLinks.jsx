import React, { useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { Link } from "react-router-dom";

function MenyoLinks() {
  const { data, isPending, error } = useFetch("/data/db.json");

  return (
    <div>
      {isPending && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="menu-list">
        {data &&
          data.quizzes.map((item) => (
            <Link
              to={`/quiz/${item.title}`}
              key={item.title}
              className="menu-item header-logo"
            >
              <figure style={{ backgroundColor: item.color }}>
                <img src={item.icon} alt={item.title} />
              </figure>
              <span>{item.title}</span>
            </Link>
          ))}
      </div>
    </div>
  );
}

export default MenyoLinks;
