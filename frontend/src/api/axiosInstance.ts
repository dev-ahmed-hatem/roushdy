import baseAxios from "axios";
import { refreshToken } from "./actions";

const axios = baseAxios.create({
    withCredentials: true,
    timeout: 12000,
    headers: {
        "Content-Type": "application/json",
    },
});

// axios.interceptors.request.use(
//     (config) => {
//         const csrfToken = getCsrfToken();
//         if (csrfToken) {
//             config.headers["X-CSRFToken"] = csrfToken;
//         }
//         return config;
//     },
//     (error) => Promise.reject(error)
// );

axios.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                await refreshToken();
                return axios(originalRequest);
            } catch (error) {
                console.log("logged out");
                // localStorage.removeItem("user");
                // window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    }
);

export default axios;
