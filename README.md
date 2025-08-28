# Markdown Note-Taking API

A RESTful API for creating, updating, deleting, and rendering markdown notes with optional image attachments. Built with Express, MongoDB (Mongoose), and Multer.

## Features

- Create, update, delete, and fetch notes
- Render notes as HTML from markdown
- Attach images to notes
- Store notes in MongoDB Atlas

## Endpoints

### Create a Note
`POST /notes`
- Body: `{ "title": "Note Title", "content": "Markdown content" }`

### Get a Note
`GET /notes/:id`

### Get All Notes
`GET /notes`

### Update a Note
`PUT /notes/update/:id`
- Body: `{ "title": "New Title", "content": "New Content" }`

### Delete a Note
`DELETE /notes/:id`

### Render Note as HTML
`GET /notes/rendered/:id`

### Upload Image to Note
`POST /upload/:id`
- Form-data: `image` (file)

## Setup

1. Clone the repo
2. Install dependencies:
    ```sh
    npm install
    ```
3. Start the server:
    ```sh
    npm start
    ```
4. The API runs on `http://localhost:3000`

## Folder Structure

- `server.js` - Main Express server
- `helpers/` - Contains:
    - `schema.js` - Mongoose schema and DB connection
    - `notesHandler.js` - Note CRUD logic
    - `multerConfig.js` - Multer config for image uploads

## Dependencies

See [package.json](package.json) for details.