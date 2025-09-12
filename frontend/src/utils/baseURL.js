// export const getBaseUrl = () => {
//     if (process.env.NODE_ENV === 'production') {
//         return 'https://your-backend.onrender.com'; // Replace with your Render backend URL
//     }
//     return 'http://localhost:5000';
// }



export const getBaseUrl = () => {
    if (
        import.meta.env.MODE === 'production') {
        return 'https://e-comm-backend-8190.onrender.com';
    }
    return 'http://localhost:5000';
};