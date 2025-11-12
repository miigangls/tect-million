export default () => ({
  port: parseInt(process.env.PORT, 10) || 4000,
  mongo: {
    uri: process.env.MONGO_URI || 'mongodb://root:root@localhost:27017/million?authSource=admin',
  },
  swagger: {
    path: process.env.SWAGGER_PATH || '/docs',
  },
});

