const TestController = {};
const ENV = import.meta.env;

const API_URL = `http://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`;

TestController.callToApi = async () => {
    try {
        const response = await fetch(`${API_URL}/test`);
        const data = await response.json();
        console.log('Test endpoint response:', data);
        return data;
    }
    catch (error) {
        console.error('Error fetching test endpoint:', error);
    }
};

export default TestController;