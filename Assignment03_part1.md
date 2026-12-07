# Assignment 3 – Part 1: Node Internals

## 1. What is the Node.js Event Loop?

It lets Node.js run async tasks without freezing the main thread. Whenever the Call Stack is empty, the Event Loop moves finished callbacks from the queue onto the stack to run.

## 2. What is Libuv and What Role Does It Play in Node.js?

It is a C/C++ library that does the async work for Node.js. It runs the Event Loop, manages the Thread Pool, and handles OS networking.

## 3. How Does Node.js Handle Asynchronous Operations Under the Hood?

Node.js sends async tasks from the Call Stack to Libuv. Once the task finishes, its callback waits in the Event Queue until the Event Loop moves it back to the Call Stack.

## 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?

- **Call Stack:** Runs synchronous code one function at a time (LIFO).
- **Event Queue:** Holds finished async callbacks waiting their turn (FIFO).
- **Event Loop:** Checks if the Call Stack is empty and moves waiting callbacks from the Event Queue onto the stack.

## 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?

**Thread Pool:** Background worker threads that Libuv uses for heavy tasks like file operations (fs) and crypto. Set the size before you run the app.

## 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?

- **Blocking:** Runs on the main thread and pauses the rest of the code until it finishes.
- **Non-Blocking:** Runs in the background via Libuv so the main thread keeps going, and the callback runs later.
