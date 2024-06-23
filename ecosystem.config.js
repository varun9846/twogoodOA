module.exports = {
    apps: [
      {
        name: 'WMP-DEV',
        script: 'npm',
        args: 'run dev -- -p 3005',
        env: {
          NODE_ENV: 'development',
          PORT: 3005,
          NODE_VERSION: '20.14.0', // Add this line
        },
      },
    ],
  };  