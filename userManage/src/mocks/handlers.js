import { productHanlders } from "./productHandlers";
import { userHanlders } from "./userHandlers";

export const handlers = [...userHanlders, ...productHanlders];
