export const getBaseUrl = () => {
    if (process.env.NODE_ENV === 'production') {
        return 'https://your-backend.onrender.com'; // Replace with your Render backend URL
    }
    return 'http://localhost:5000';
}