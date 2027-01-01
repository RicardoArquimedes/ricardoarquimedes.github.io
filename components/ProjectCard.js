import React from "react";

export default function ProjectCard({ title, desc, link, imgUrl, headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <a
      href={link}
      className="w-full block shadow-2xl bg-white dark:bg-gray-800 group"
    >
      <div className="h-72 overflow-hidden">
        <img
          src={imgUrl}
          alt={`${title} screenshot`}
          className="transform group-hover:scale-110 transition duration-500 ease-out object-cover h-full w-full"
        />
      </div>
      <div className="p-6">
        <Heading className="font-bold text-2xl text-gray-800 dark:text-gray-100">
          {title}
        </Heading>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">{desc}</p>
      </div>
    </a>
  );
}
