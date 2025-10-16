const fastify = require("fastify")({ logger: true });
const PORT = 4000;

fastify.get("/", async (request, reply) => {
  return { message: "Welcome to Fastify API ⚡" };
});

fastify.get("/users", async (request, reply) => {
  return [
    { id: 1, name: "Rajat" },
    { id: 2, name: "Sharma" }
  ];
});

fastify.post("/add", async (request, reply) => {
  const newUser = request.body;
  fastify.log.info("New user added:", newUser);
  return { message: "User added!", user: newUser };
});

const start = async () => {
  try {
    await fastify.listen({ port: PORT });
    console.log(`⚡ Fastify API running at http://localhost:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
