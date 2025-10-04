import React, { useEffect, useState } from "react";
import axios from 'axios';
import OneProject from "./OneProject";

function Project() {
  const [project, setProject] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/get-project")
      .then(res => setProject(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="h-screen bg-cover bg-center bg-[url('/src/assets/img2.jpg')]">
      <h1 className="text-fuchsia-700 text-5xl text-center font-extrabold p-10">My Projects</h1>
        <p className="text-lg text-white text-shadow-2xs">
        Welcome to my project gallery! Here you can explore some of the applications and tools I’ve built using various technologies. Each project showcases my skills in development, design, and problem-solving. Scroll horizontally to see all of them.
        </p>
      <div className="overflow-x-auto py-10">
        <div className="flex flex-wrap gap-6 w-max">
          {project.map((proj) => (
            <OneProject key={proj.id} proj={proj} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default Project;
