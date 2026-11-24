"use client";

import { useContext } from "react";

import { NamedModelContext } from "@/marketing/Models/NamedModelContext";

/** The model named now, and how to name one. */
export const useNamedModel = () => useContext(NamedModelContext);
