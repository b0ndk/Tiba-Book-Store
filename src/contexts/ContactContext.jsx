"use client";

import { createContext, useContext } from "react";

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const whatsappNumber = "201091848808";
  return <ContactContext.Provider value={{ whatsappNumber }}>{children}</ContactContext.Provider>;
};

export const useContact = () => useContext(ContactContext); 