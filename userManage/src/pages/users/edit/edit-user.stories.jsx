import EditUser from ".";

let originalFetch = globalThis.fetch;

export default {
  title: "pages/edit-user",
  component: EditUser,
};

export const withSuccess = {
  parameters: {
    path: "/users/1/edit",
    pathname: "/users/:id/edit",
  },
};

export const withError = {
  parameters: {
    path: "/users/2/edit",
    pathname: "/users/:id/edit",
  },
};
