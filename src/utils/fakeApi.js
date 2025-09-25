export function fetchMessage(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Hello from asyns Promise");
            } else {
                reject(new Error("Server error"));
            }
        }, 2000);
    });
} 