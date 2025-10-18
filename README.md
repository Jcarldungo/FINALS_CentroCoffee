User Manual: Running the Centro Coffee Website
This guide explains how to start the Centro Coffee Ordering and Management System on your local computer. The system has two main parts that need to be run separately: the Backend (server, API, admin panel) and the Frontend (customer website). You will need two terminal windows open simultaneously.


 ## Prerequisites
Node.js: Ensure you have Node.js installed on your computer. You can download it from nodejs.org.

MongoDB Atlas: Your MongoDB database cluster should be running in the cloud.

Project Files: You need the complete project folder (FINALS_CentroCoffee).
w
## Step 1: Start the Backend Server (Node.js/Express)
This server handles the database connection, API, image uploads, and the admin panel.

Open Terminal 1: Launch your first terminal or command prompt window.

Navigate to the Backend Directory: Use the cd command to go into your project's backend folder.
cd "path/to/Midterm-Project---Centro-main/backend"
(Replace path/to with the actual path on your computer)


Start the Server: Run the following command:
(node server.js)

Confirmation: You should see messages in the terminal confirming the connection to MongoDB and that the server is running, usually like:
Successfully connected to MongoDB!
Server is running on http://localhost:3000
Leave this terminal window running.

## Step 2: Start the Frontend Server (Vue.js)
This server runs the customer-facing website.

Open Terminal 2: Launch a second, separate terminal or command prompt window.

Navigate to the Frontend Directory: Use the cd command to go into your project's frontend folder.

Bash

cd "path/to/Midterm-Project---Centro-main/frontend"
(Replace path/to with the actual path)

Start the Development Server: Run the following command:

Bash

npm run serve
Confirmation: The terminal will compile the project and give you an address, usually:

App running at:
- Local:   http://localhost:8080/ 
Leave this terminal window running as well.

## Step 3: Access the Website and Admin Panel
Now that both servers are running, you can access the different parts of your application:

Customer Website: Open your web browser and go to http://localhost:8080. 🌐

Admin Panel: Open a new tab or window in your web browser and go to http://localhost:3000. 🧑‍💻 (This will automatically redirect to the admin login page).

## Stopping the Application
To stop the website, simply go back to each of the two terminal windows and press Ctrl + C.
