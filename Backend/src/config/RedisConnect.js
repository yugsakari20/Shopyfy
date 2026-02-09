const { createClient } = require("redis");

let client;

async function RedisConnect() {
  if (!client) {
    client = createClient({
      username: process.env.REDIS_CLOUD_USERNAME,
      password: process.env.REDIS_CLOUD_PASSWORD,
      socket: {
        host: process.env.REDIS_CLOUD_HOST,
        port: 11500,
      },
    });

    client.on("error", (err) => console.error("Redis Connection Error:", err));

    await client.connect();
    console.log("Redis connected ......");
  }
  return client;
}

module.exports = RedisConnect;
