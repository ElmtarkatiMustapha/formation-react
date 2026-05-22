import { http, HttpResponse } from "msw";

const usersData = [
  {
    id: 1,
    firstName: "Alice",
    lastName: "bob",
    email: "dd@dd.com",
    phone: "0666558877",
  },
  {
    id: 3,
    firstName: "Foo",
    lastName: "Bar",
    email: "dsssd@dd.com",
    phone: "065656+54666558877",
  },
];
// /users

const fetchUsers = http.get("http://localhost:8181/api/users", () => {
  return HttpResponse.json(usersData);
});

export const fetchUsersError = http.get(
  "http://localhost:8181/api/users",
  () => {
    return HttpResponse.json(null, { status: 404 });
  },
);

const fetchUserSuccess = http.get("/api/users/1", () => {
  return HttpResponse.json(usersData[0]);
});

const fetchUserError = http.get("/api/users/2", () => {
  return HttpResponse.json(null, { status: 404 });
});

export const userHanlders = [fetchUsers, fetchUserSuccess, fetchUserError];
