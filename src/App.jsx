import JobComponent from "./JobComponent";
import "./App.css";
import { useEffect, useState } from "react";
import { CiFilter } from "react-icons/ci";
import SideBar from "./SideBar";

function App() {
  const [jobs, setJobs] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  function handleOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleCheck(e) {
    const nameAttr = e.target.name;
    setActive((prev) => (prev === nameAttr ? "" : nameAttr));
  }

  function handleReset() {
    setActive("");
  }

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/data.json");
      const data = await res.json();
      setJobs(data);
    }

    fetchData();
  }, []);
  const filteredJobs = jobs.filter((job) => {
    if (active === "") return true;
    return (
      job.role === active ||
      job.level === active ||
      job.languages?.includes(active)
    );
  });

  return (
    <div className="main">
      <div className="background"></div>

      <button className="filter" onClick={handleOpen}>
        <CiFilter />
        Filter
      </button>
      {open !== false && (
        <SideBar
          onClick={handleClose}
          onSelect={handleCheck}
          onReset={handleReset}
          active={active}
        />
      )}
      {filteredJobs.map((job) => {
        return (
          <JobComponent
            key={job.id}
            company={job.company}
            logo={job.logo}
            newComp={job.new}
            featured={job.featured}
            position={job.position}
            role={job.role}
            level={job.level}
            postedAt={job.postedAt}
            contract={job.contract}
            location={job.location}
            languages={job.languages}
            tools={job.tools}
          />
        );
      })}
      <div class="attribution">
        Challenge by{" "}
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="https://linda-opolo.vercel.app/">Eleanor Opolo</a>.
      </div>
    </div>
  );
}

export default App;
