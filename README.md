# CSE343 Web Development - Lab 8: Mini-Twitter Backend

Express server for the mini-twitter REST API from Lab 8 (Servers & Node.js), Ain Shams University. Data is kept in JavaScript arrays, so it resets every time the server restarts.

## Endpoints

| Method | Path | Body |
|---|---|---|
| GET | /posts | |
| GET | /posts/:id | |
| POST | /posts | `{ "name": "...", "content": "..." }` |
| PUT | /posts/:id | `{ "name": "...", "content": "..." }` |
| DELETE | /posts/:id | |
| GET | /posts/:id/comments | |
| POST | /posts/:id/comments | `{ "comment": "..." }` |

## Run

```
npm install
node server.js
```

The server runs on http://localhost:3000. You can test it with `mini-twitter.postman_collection.json` in Postman.

## Node file system examples

`fs_sync.js`, `fs_callback.js` and `fs_async.js` read `example.txt` in three different ways (synchronous, callback, async/await).

```
node fs_sync.js
node fs_callback.js
node fs_async.js
```
