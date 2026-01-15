function storeUserLogin(userId, timestamp) {
    if (typeof userId !== 'string' || userId.trim() === '') {
        throw new Error('Invalid userId: must be a non-empty string.');
    }
    if (!(timestamp instanceof Date) || isNaN(timestamp)) {
        throw new Error('Invalid timestamp: must be a valid Date object.');
    }
    // Simulate storing the user login information
    console.log(`Storing login for user: ${userId} at ${timestamp.toISOString()}`);
}

function validateUserLogin(userId, timestamp) {
    try {
        storeUserLogin(userId, timestamp);
        return { valid: true, message: 'User login is valid and stored successfully.' };
    } catch (error) {
        return { valid: false, message: error.message };
    }
}

// Example usage:
const result1 = validateUserLogin('user123', new Date());
console.log(result1); // { valid: true, message: 'User login is valid and stored successfully.' }