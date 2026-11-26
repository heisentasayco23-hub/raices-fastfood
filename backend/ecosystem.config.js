// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'raices-backend',
      script: './backend/dist/index.js', // Usará el código compilado
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 4000,
      },
    },
  ],
};
