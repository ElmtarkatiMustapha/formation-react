import { http, HttpResponse } from "msw";

import UserList from "./";
import { fetchUsersError } from "../../mocks/userHandlers";
import { handlers } from "../../mocks/handlers";

export default {
  title: "pages/list-users",
  component: UserList,
};

export const displayUserWithSuccess = {};

export const displayUserWithError = {
  parameters: {
    msw: {
      handlers: [fetchUsersError, ...handlers],
    },
  },
};
