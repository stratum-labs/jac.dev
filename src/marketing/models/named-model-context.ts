import { createContext } from "react";

/** Which model a figure is pointing at (-1 for none), and how to name one. */
export type NamedModel = { model: number; name: (model: number) => void };

/** The model named now. Outside a provider, nothing listens: naming a model goes nowhere. */
export const NamedModelContext = createContext<NamedModel>({ model: -1, name: () => {} });
