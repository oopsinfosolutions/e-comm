// export const getBaseUrl = () => {
//     return "http://localhost:5000"
//         // "https://your-backend.onrender.com";
// }// utils/baseURL.js
export const getBaseUrl = () => {
    return import.meta.env.VITE_API_URL || "http://localhost:5000";
};