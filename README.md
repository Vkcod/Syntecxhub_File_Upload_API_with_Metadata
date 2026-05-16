# User Profile Image Upload API with Metadata

This project is a RESTful API built using Node.js, Express.js, MongoDB, Mongoose, and Multer.

It was created as part of my internship project at Syntecxhub. The project allows users to upload, update, view, and delete their profile picture. The uploaded image metadata is stored in MongoDB and associated with a user document.

## Features

- Create a new user
- Get all users
- Get a single user by ID
- Upload user profile picture
- Update user profile picture
- Delete user profile picture
- Store file metadata in MongoDB
- Associate uploaded image with user document
- Serve uploaded images using URL
- Validate image file type
- Restrict file size to 2MB
- Handle multipart/form-data using Multer
- Proper status codes and JSON responses

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- Dotenv
- CORS
- Postman

## Project Structure

```bash
user-profile-image-upload-api
│
├── controllers
│   └── userController.js
│
├── models
│   └── User.js
│
├── routes
│   └── userRoutes.js
│
├── uploads
│
├── .env
├── server.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/user-profile-image-upload-api.git
```

Go to the project folder:

```bash
cd user-profile-image-upload-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root folder and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/profile_image_upload_api
BASE_URL=http://localhost:5000
```

Run the project:

```bash
npm run dev
```

The server will start on:

```bash
http://localhost:5000
```

## User Model

Each user contains basic details and profile picture metadata.

```json
{
  "name": "Vikas Kushwaha",
  "email": "vikas@example.com",
  "profilePicture": {
    "filename": "profile-1715600000000-123456789.png",
    "path": "uploads/profile-1715600000000-123456789.png",
    "url": "http://localhost:5000/uploads/profile-1715600000000-123456789.png",
    "mimetype": "image/png",
    "size": 120000
  }
}
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users` | Create a new user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get a single user by ID |
| POST | `/api/users/:id/profile-picture` | Upload profile picture |
| PUT | `/api/users/:id/profile-picture` | Update profile picture |
| DELETE | `/api/users/:id/profile-picture` | Delete profile picture |
| GET | `/uploads/:filename` | Serve uploaded image |

## Create User

```http
POST /api/users
```

Request body:

```json
{
  "name": "Vikas Kushwaha",
  "email": "vikas@example.com"
}
```

Sample response:

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "6644c8f23b9d9f8a12c12345",
    "name": "Vikas Kushwaha",
    "email": "vikas@example.com",
    "profilePicture": null,
    "createdAt": "2026-05-14T10:30:00.000Z",
    "updatedAt": "2026-05-14T10:30:00.000Z"
  }
}
```

## Get All Users

```http
GET /api/users
```

Sample response:

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "totalUsers": 1,
  "data": [
    {
      "_id": "6644c8f23b9d9f8a12c12345",
      "name": "Vikas Kushwaha",
      "email": "vikas@example.com",
      "profilePicture": null
    }
  ]
}
```

## Get Single User By ID

```http
GET /api/users/user_id_here
```

## Upload Profile Picture

```http
POST /api/users/user_id_here/profile-picture
```

In Postman, use:

```text
Body → form-data
Key: profilePicture
Type: File
Value: Select image file
```

Important: the file field name must be:

```text
profilePicture
```

Sample response:

```json
{
  "success": true,
  "message": "Profile picture uploaded successfully",
  "data": {
    "filename": "profile-1715600000000-123456789.png",
    "path": "uploads/profile-1715600000000-123456789.png",
    "url": "http://localhost:5000/uploads/profile-1715600000000-123456789.png",
    "mimetype": "image/png",
    "size": 120000
  }
}
```

## Update Profile Picture

```http
PUT /api/users/user_id_here/profile-picture
```

In Postman, use:

```text
Body → form-data
Key: profilePicture
Type: File
Value: Select new image file
```

When a new profile picture is uploaded, the old image is deleted from the `uploads` folder and the new image metadata is saved in MongoDB.

## Delete Profile Picture

```http
DELETE /api/users/user_id_here/profile-picture
```

Sample response:

```json
{
  "success": true,
  "message": "Profile picture deleted successfully"
}
```

After deleting, the image is removed from the `uploads` folder and the `profilePicture` field becomes `null`.

## Serve Uploaded Image

After uploading an image, the API returns an image URL.

Example:

```http
http://localhost:5000/uploads/profile-1715600000000-123456789.png
```

Open this URL in the browser to view the uploaded image.

## File Validation

Only image files are allowed.

Allowed file types:

```text
jpg, jpeg, png, webp
```

Maximum file size:

```text
2MB
```

If another file type is uploaded, the API returns an error.

Example:

```json
{
  "success": false,
  "message": "Only image files are allowed: jpeg, jpg, png, webp"
}
```

## Multipart Form Data

This project uses Multer to handle `multipart/form-data`.

The image must be uploaded using the key:

```text
profilePicture
```

## Testing Steps

The API was tested using Postman.

Testing process:

1. Create a user using the POST API
2. Copy the user ID from the response
3. Upload profile picture using the user ID
4. Open the returned image URL in the browser
5. Get the user by ID and check image metadata
6. Update the profile picture with a new image
7. Check that the old image is removed from the uploads folder
8. Delete the profile picture
9. Check that the image is removed and metadata becomes null

## Example Flow

Create user:

```http
POST /api/users
```

Upload image:

```http
POST /api/users/6644c8f23b9d9f8a12c12345/profile-picture
```

View image:

```http
GET /uploads/profile-1715600000000-123456789.png
```

Update image:

```http
PUT /api/users/6644c8f23b9d9f8a12c12345/profile-picture
```

Delete image:

```http
DELETE /api/users/6644c8f23b9d9f8a12c12345/profile-picture
```

## Error Response Examples

User not found:

```json
{
  "success": false,
  "message": "User not found"
}
```

No image uploaded:

```json
{
  "success": false,
  "message": "Please upload an image file"
}
```

No profile picture found:

```json
{
  "success": false,
  "message": "User does not have a profile picture"
}
```

## Author

Vikas Kushwaha