#!/bin/bash

# Load NVM
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Use the desired Node.js version
nvm use 20.14.0

# Start the app with PM2
pm2 start ecosystem.config.js
