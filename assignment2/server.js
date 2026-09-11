const http = require("http");
const fs = require("fs");

const PORT = 3001;
const file = "data.json";

// Read data from JSON file
function readData() {
    const data = fs.readFileSync(file, "utf-8");
    return JSON.parse(data);
}

// Save data into JSON file
function writeData(data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    // =========================
    // READ
    // =========================
    if (req.method === "GET" && req.url === "/read") {

        const data = readData();

        res.writeHead(200);
        res.end(JSON.stringify(data));
    }

    // =========================
    // CREATE / ADD
    // =========================
    else if (req.method === "POST" && req.url === "/create") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const newUser = JSON.parse(body);
            const data = readData();

            newUser.id = data.length + 1;

            data.push(newUser);

            writeData(data);

            res.writeHead(201);
            res.end(JSON.stringify({
                message: "User created successfully",
                user: newUser
            }));
        });
    }

    // =========================
    // UPDATE
    // =========================
    else if (req.method === "PUT" && req.url.startsWith("/update/")) {

        const id = parseInt(req.url.split("/")[2]);

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const updatedUser = JSON.parse(body);
            const data = readData();

            const index = data.findIndex(user => user.id === id);

            if (index === -1) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    message: "User not found"
                }));
                return;
            }

            data[index] = {
                id: id,
                ...updatedUser
            };

            writeData(data);

            res.writeHead(200);
            res.end(JSON.stringify({
                message: "User updated successfully",
                user: data[index]
            }));
        });
    }

    // =========================
    // DELETE
    // =========================
    else if (req.method === "DELETE" && req.url.startsWith("/delete/")) {

        const id = parseInt(req.url.split("/")[2]);

        const data = readData();

        const newData = data.filter(user => user.id !== id);

        if (data.length === newData.length) {
            res.writeHead(404);
            res.end(JSON.stringify({
                message: "User not found"
            }));
            return;
        }

        writeData(newData);

        res.writeHead(200);
        res.end(JSON.stringify({
            message: "User deleted successfully"
        }));
    }

    // =========================
    // INVALID ROUTE
    // =========================
    else {

        res.writeHead(404);
        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});