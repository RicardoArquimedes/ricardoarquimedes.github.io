import React from "react";
import { RoughNotationGroup } from "react-rough-notation";
import { RainbowHighlight } from "./RainbowHighlight";
import userData from "@constants/data";

export default function Hero() {
  const colors = ["#F59E0B", "#84CC16", "#10B981"];
  return (
    <div className="flex flex-row justify-center items-start overflow-hidden">
      {/* Text container */}

      <div className="w-full md:w-1/2 mx-auto text-center md:text-left lg:p-20">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900">
          <RoughNotationGroup show={true}>
            {["Senior", "Frontend", "Developer"].map((word, idx) => (
              <span key={word} className="block my-2">
                <RainbowHighlight color={colors[idx]}>{word}</RainbowHighlight>{" "}
              </span>
            ))}
          </RoughNotationGroup>
        </h1>
        <p className="mt-6 mb-10 px-4 md:px-0 text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-200">
          Building micro-frontends with Angular and AWS.
        </p>
      </div>
      {/* Image container */}
      <div className="hidden lg:block relative w-full md:w-1/2 -mr-40 mt-20">
        <div className="w-3/4 ">
          <img src={userData.avatarUrl} alt="Portrait of Ricardo Arquímedes" width="1024" height="871" className="w-full h-auto shadow" />
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="flex flex-row space-x-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-arrow-90deg-up"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M4.854 1.146a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L4 2.707V12.5A2.5 2.5 0 0 0 6.5 15h8a.5.5 0 0 0 0-1h-8A1.5 1.5 0 0 1 5 12.5V2.707l3.146 3.147a.5.5 0 1 0 .708-.708l-4-4z"
                />
              </svg>
           <p className="font-mono">It's me, Hi 👋🏾</p>
            </div>
            <div className="flex flex-row">
              {userData.certifications?.map((cert, idx) => (
                <a
                  key={idx}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={cert.title}
                  className={`${idx === 0 ? "" : "-ml-3"} rounded-full ring-2 ring-white dark:ring-gray-800 transition-transform duration-300 hover:scale-110 hover:z-10`}
                >
                  <img
                    src={cert.imgUrl}
                    alt={cert.title}
                    className="h-10 w-10 rounded-full bg-white object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
