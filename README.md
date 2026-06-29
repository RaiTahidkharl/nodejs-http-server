Node.js HTTP Server

This project is a simple HTTP server built with Node.js using only its built-in modules. I created it while learning the fundamentals of Node.js, including how servers work, how to read and write files, and how asynchronous programming is handled through the Event Loop.

The goal of this project was to understand the core concepts of Node.js before moving on to frameworks like Express.js.

---

Features

* Built a basic HTTP server using the `http` module
* Read data from a file using the `fs` module
* Write data to a file using the `fs` module
* Used `EventEmitter` to handle custom events
* Configured npm scripts with `package.json`
* Learned how the Node.js Event Loop works

---

 Project Structure

```text
nodejs-http-server/
│
├── app.js
├── data.txt
├── package.json
└── README.md
```

---

 Getting Started

 Clone the repository

```bash
git clone git remote add origin https://github.com/RaiTahidkharl/nodejs-http-server.git
```

### Move into the project folder

```bash
cd nodejs-http-server
```

### Start the server

```bash
npm start
```

Once the server is running, open your browser and visit:

```text
http://localhost:3000
```

---

 Routes

### `/`

Displays the current contents of `data.txt`.

### `/write`

Writes the following text into `data.txt`:

```text
Hello from Node.js File System!
```

After visiting this route, refreshing the home page will show the updated file content.

---

 What I Learned

While building this project, I learned how to:

* Create a server using Node.js
* Handle incoming HTTP requests
* Read and write files asynchronously
* Use custom events with `EventEmitter`
* Work with npm and package scripts
* Understand the basics of the Node.js Event Loop

---

 Understanding the Event Loop

Node.js runs on a single thread, but it can still handle multiple requests efficiently. When a task like reading a file takes time, Node.js doesn't stop the entire program. Instead, it continues handling other tasks while waiting for the file operation to finish. Once it's complete, the callback is executed through the Event Loop. This is what makes Node.js fast and efficient for handling many connections.

---

npm Script

Run the project with:

```bash
npm start
```

---

Future Improvements

Some features I'd like to add in the future:

* Better routing
* HTML pages instead of plain text
* JSON API responses
* Express.js integration
* Database connectivity (MongoDB or MySQL)

---

 Author

Rai Tahid

GitHub: https://github.com/raitahidkharal
---

License

This project was built for learning purposes as part of my Node.js fundamentals journey.
