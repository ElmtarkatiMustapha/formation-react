import { http, HttpResponse } from "msw";
import UserView from ".";

let originalFetch = globalThis.fetch;

export default {
  title: "pages/view-user",
  component: UserView,
};

export const displayUserWithSuccess = {
  parameters: {
    path: "/users/1/view",
    pathname: "/users/:id/view",
  },
};

export const displayUserWithError = {
  parameters: {
    path: "/users/2/view",
    pathname: "/users/:id/view",
  },
};
