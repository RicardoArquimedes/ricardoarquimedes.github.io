import userData from "@constants/data";
import React from "react";

export default function Experience() {
  return (
    <section className="bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto h-48 bg-white dark:bg-gray-800">
        <h1 className=" text-5xl md:text-9xl font-bold py-20 text-center md:text-left">
          Experience
        </h1>
      </div>
      <div className="bg-[#F1F1F1] dark:bg-gray-900 -mt-4">
        <div className="grid grid-cols-1 dark:bg-gray-900 max-w-xl mx-auto pt-20">
          {/* Experience card */}
          {userData.experience.map((exp, idx) => (
            <React.Fragment key={idx}>
              <ExperienceCard
                title={exp.title}
                desc={exp.desc}
                year={exp.year}
                company={exp.company}
              />
              {idx === userData.experience.length - 1 ? null : (
                <div className="divider-container flex flex-col items-center -mt-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full relative z-10">
                    <div className="w-4 h-4 bg-green-500 rounded-full relative z-10 animate-ping"></div>
                  </div>
                  <div className="w-1 h-24 bg-gray-200 dark:bg-gray-500 rounded-full -mt-2"></div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-4 pt-20 pb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-700 dark:text-gray-200 text-center">
            Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {userData.certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block border p-6 rounded-md shadow-xl bg-white dark:bg-gray-800"
              >
                <img src={cert.imgUrl} alt="" className="h-20 w-20" />
                <h3 className="font-semibold text-xl mt-4">{cert.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {cert.issuer} · {cert.date}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  {cert.desc}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const ExperienceCard = ({ title, desc, year, company }) => {
  return (
    <div className="relative experience-card border p-4 rounded-md shadow-xl bg-white dark:bg-gray-800 z-10 mx-4">
      <p className="absolute -top-10 md:-left-10 md:-top-10 text-4xl text-gray-600 font-bold dark:text-gray-200">
        {year}
      </p>
      <h2 className="font-semibold text-xl">{title}</h2>
      <p className="text-gray-600 dark:text-gray-400">{company}</p>
      <p className="text-gray-600 dark:text-gray-400 my-2">{desc}</p>
    </div>
  );
};
