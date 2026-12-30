import AxiosConfig from "./AxiosConfig";
import { BASE_URL } from "./Baseurl";

export const registerUser = (data) => {
    return AxiosConfig("POST", `${BASE_URL}/users/register`, data);
};

export const loginUser = (data) => {
    return AxiosConfig("POST", `${BASE_URL}/users/login`, data);
};

export const dashboardUser = (token) => {
    return AxiosConfig(
        "GET",
        `${BASE_URL}/users/dashboard`,
        {},
        { Authorization: `Bearer ${token}` }
    );
};