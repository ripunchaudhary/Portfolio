import React from "react";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {technologies.map((technology) => (
        <div
          key={technology.name}
          className="w-24 h-24 flex flex-col items-center justify-center
                     bg-[#0f172a] rounded-xl
                     hover:-translate-y-2 hover:scale-105
                     transition-all duration-300"
        >
          <img
            src={technology.icon}
            alt={technology.name}
            className="w-10 h-10 object-contain"
          />
          <p className="mt-2 text-xs text-gray-300 text-center">
            {technology.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
