export default () => ({
  app: {
    port: process.env.PORT,
    env: process.env.NODE_ENV,
  },
  database: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  kafka: {
    brokers: process.env.KAFKA_BROKERS?.split(','),
    clientId: process.env.KAFKA_CLIENT_ID,
  },
});
