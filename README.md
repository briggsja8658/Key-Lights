# Key Lights
- High level
    * Key Lights is a local web tool for discovering and controlling Elgato Key Lights on a LAN.
    * It provides a small Express server with an EJS view for quick testing.
    * mDNS discovery is used to locate lights.
    * Optional Python scripts allow direct on or off requests to fixed IPs.
    * Built as a fast way to automate studio lighting.


# Features
- Primary Goal
   * Toggle Elgato Key Lights from a local web UI or script.

- Users can
   * Load the local UI and trigger a `/turnOn` request.
   * Use Python scripts to turn lights on or off.

- Administration can
   * Discover devices with mDNS (`_elg` services).
   * Adjust IP addresses and light settings in the scripts.


# Tech
- Server
    * Node.js (Express)
    * EJS templates
    * mdns-js
- Client
    * Minimal HTML and JS
- DB
    * N/A


# Prerequisites
- Node.js (16+ recommended)
- Elgato Key Light devices on the same network
- Optional: Python 3 + `requests` for the scripts


# Run the project
- Clone the repository (if not already cloned)
    * git clone `https://github.com/briggsja8658/Key-Lights.git`
    * cd Key-Lights
- Install dependencies
    * npm install
- Start
    * node app.js
- Go to
    * `http://localhost:<printed-port>` in your browser.


# Project structure (top-level)
- `app.js` - application entry point
- `controller/` - Express routes
- `models/` - mDNS discovery and direct control scripts
- `views/` - EJS templates


# Notes
- Data and logs
    * Port is chosen dynamically between 3976 and 9146
    * Python scripts use hard-coded IP addresses
- Git
    * No persistent data is stored
