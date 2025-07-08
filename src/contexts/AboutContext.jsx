"use client";

import { createContext, useContext } from "react";

const AboutContext = createContext();

export const AboutProvider = ({ children }) => {
  const content = {
    title: "عن دار النشر",
    body: "تأسست دار النشر بهدف نشر الثقافة والمعرفة من خلال تقديم كتب عالية الجودة فكرًا ومحتوى. رؤيتنا هي إثراء القارئ العربي بما يستحق."
  };
  return <AboutContext.Provider value={content}>{children}</AboutContext.Provider>;
};

export const useAbout = () => useContext(AboutContext); 