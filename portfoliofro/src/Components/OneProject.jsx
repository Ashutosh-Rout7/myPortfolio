import React from "react";

const OneProject = ({ proj }) => {
  return (
    <div className="bg-violet-800 w-[350px] h-[200px] flex rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 shrink-0 overflow-hidden">
      {/* Image Section */}
      <div className="w-1/2">
        <img
          src={`http://localhost:8080${proj.imageurl}`}
          alt={proj.title}
          className="w-full h-full object-cover rounded-l-xl"
        />
      </div>

      {/* Content Section */}
      <div className="w-1/2 p-4 flex flex-col justify-center text-white">
        <h3 className="text-lg font-semibold mb-1">{proj.title}</h3>
        <p className="text-sm text-gray-200 mb-2">{proj.description}</p>
        <p className="text-sm text-blue-300">
          <span className="font-semibold">Tech:</span> {proj.techstack}
        </p>
      </div>
    </div>
  );
};

export default OneProject;
