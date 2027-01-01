import React from "react";
import userData from "@constants/data";

export default function Contact() {
  return (
    <section>
      <div className="max-w-6xl mx-auto h-48 bg-white dark:bg-gray-800 antialiased">
        <h1 className=" text-5xl md:text-9xl font-bold py-20 text-center md:text-left">
          Contact
        </h1>
      </div>
      <div className="relative z-10 rounded-md shadow-md bg-[#02044A] p-8 md:p-10 lg:p-20 max-w-6xl mx-auto mb-20 -mt-4">
        <h2 className="text-gray-50 font-semibold text-3xl">Let's talk.</h2>
        <p className="text-lg text-gray-200 mt-4 max-w-2xl">
          The best way to reach me is by email or LinkedIn. I'm based in{" "}
          {userData.address}.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <a
            href={`mailto:${userData.email}`}
            className="rounded-md bg-white px-6 py-3 font-bold text-center text-[#02044A] hover:bg-gray-200 break-all"
          >
            {userData.email}
          </a>
          <a
            href={userData.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white px-6 py-3 font-bold text-center text-white hover:bg-white hover:text-[#02044A]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
