import React from "react";
import { LuDot } from "react-icons/lu";
function JobComponent({
  company,
  logo,
  newComp,
  featured,
  position,
  role,
  level,
  postedAt,
  contract,
  location,
  languages,
  tools,
}) {
  return (
    <div className="jobCard">
      <div className="companyDets">
        <img src={logo} alt={company} className="logo" />
        <div className="description">
          <div className="company">
            <p className="name">{company}</p>
            {newComp === true && <p className="new">NEW!</p>}
            {featured === true && <p className="featured">FEATURED</p>}
          </div>
          <h4 className="position">{position}</h4>
          <div className="timings">
            <p className="posted">{postedAt}</p>
            <LuDot className="dot" />
            <p className="contract">{contract}</p>
            <LuDot className="dot" />
            <p className="location">{location}</p>
          </div>
        </div>
      </div>
      <hr className="line" />
      <div className="technologies">
        <p className="role">{role}</p>
        <p className="level">{level}</p>
        {languages.map((language) => {
          return <p className="language">{language}</p>;
        })}
        {tools.map((tool) => {
          return <p className="tool">{tool}</p>;
        })}
      </div>
    </div>
  );
}

export default JobComponent;
