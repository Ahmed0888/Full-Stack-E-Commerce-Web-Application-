// apiService.js
export const apiRequest = (url, params = {}) => {
    return new Promise((resolve, reject) => {
        fetch(`http://localhost:3000${url}`, {
            credentials: "include", // important for cookies
            ...params
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                resolve(data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
                reject(error);
            });
    });
};
