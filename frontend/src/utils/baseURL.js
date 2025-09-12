// export const getBaseUrl = () => {
//     if (process.env.NODE_ENV === 'production') {
//         return 'https://your-backend.onrender.com'; // Replace with your Render backend URL
//     }
//     return 'http://localhost:5000';
// }


export const getBaseUrl = () => {
    return import.meta.env.VITE_API_URL;
};