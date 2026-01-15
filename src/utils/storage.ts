const AUTH_KEY = "isAuthenticated";

export const login = () => {
  localStorage.setItem(AUTH_KEY, "true");
};

export const logout = () => {
  localStorage.removeItem(AUTH_KEY);
};

export const isAuthenticated = (): boolean => {
  return localStorage.getItem(AUTH_KEY) === "true";
};


export const getEmployees = () =>
  JSON.parse(localStorage.getItem("employees") || "[]");

export const saveEmployees = (data:any[]) =>
  localStorage.setItem("employees", JSON.stringify(data));
