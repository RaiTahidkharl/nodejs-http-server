const http = require("http");
const fs = require("fs");
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("requestReceived", () => {
    console.log("A new request was received.");
});

const server = http.createServer((req, res) => {

    eventEmitter.emit("requestReceived");

    if (req.url === "/") {

        fs.readFile("data.txt", "utf8", (err, data) => {

            if (err) {

                res.writeHead(500, {
                    "Content-Type": "text/plain"
                });

                res.end("Error reading file");

                return;
            }

            res.writeHead(200, {
                "Content-Type": "text/plain"
            });

            res.end(data);

        });

    }

    else if (req.url === "/write") {

        fs.writeFile("data.txt",
            "Hello from Node.js File System!",
            (err) => {

                if (err) {

                    res.writeHead(500);

                    res.end("Write Failed");

                    return;
                }

                res.writeHead(200);

                res.end("File Written Successfully");

            });

    }

    else {

        res.writeHead(404);

        res.end("Page Not Found");

    }

});

server.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});