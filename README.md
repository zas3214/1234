# 1234

This project is a static website with a SQLite backend. It uses the sample data from `travel_database.sql` and serves travel destinations and details through a local server.

## Run Steps

1. Open a terminal and change to the project directory:
   ```powershell
   cd c:\Users\zas321\Desktop\1234-main
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the server:
   ```powershell
   npm start
   ```
4. Open in your browser:
   ```text
   http://localhost:3010/hmtl.html
   ```
   If you want to use another computer on the same network, replace `localhost` with the server machine's IP address, for example:
   ```text
   http://192.168.1.100:3010/hmtl.html
   ```
   Do not open `hmtl.html`, `product.html`, or `add-product.html` via `file://` on the remote machine. These pages must be loaded through the web server so API requests can reach `server.js`.

## Implemented

- `server.js`: Express + SQLite backend
- `travel.db`: created automatically from `travel_database.sql` on first run
- `/api/destinations`: fetch all travel destinations
- `/api/destinations/:id`: fetch destination details
- `hmtl.html`: homepage loads destination cards from the API
- `product.html`: detail page displays data based on URL parameters

## Notes

The backend database is initialized from `travel_database.sql` when `travel.db` does not yet exist. If you want the updated English seed content to take effect, delete `travel.db` and restart the server.

To improve further, you can add:

- login/user sessions
- booking workflow and form submission
- richer frontend styling and pagination

