import React from "react";
import ContainerBlock from "../components/ContainerBlock";
import AboutMe from "../components/AboutMe";

export default function about() {
  return (
    <ContainerBlock
      title="About - Ricardo Arquímedes"
      description="Ricardo Arquímedes: frontend and AWS experience in banking, certifications and Master's in Software Architecture."
    >
      <AboutMe />
    </ContainerBlock>
  );
}
