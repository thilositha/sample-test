// server.js

const http = require('http');
const mathUtils = require('./mathModule'); // Import module

http.createServer((req, res) => {

    res.write("Custom Module Example\n");
    res.write("Add: " + mathUtils.add(5, 3) + "\n");
    res.write("Multiply: " + mathUtils.multiply(4, 2));

    res.end();

}).listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
