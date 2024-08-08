module.exports = {
  apps: [
    {
      name: 'WMP-DEV',
      script: 'npm',
      args: 'run start -- -p 3055',
      env: {
        NODE_ENV: 'development',
        PORT: 3005,
        NODE_VERSION: '20.14.0', // Add this line
        ...require('dotenv').config({ path: './.env' }).parsed
      },
    },
  ],
};
