async function insertIntoPlayerDatabase(connection, inputData) {
    const query = "INSERT INTO players (username, password) VALUES (?, ?)";
    return await connection.execute(query, [
        inputData.username,
        inputData.password,
    ]);
} 

module.exports = { insertIntoPlayerDatabase };
