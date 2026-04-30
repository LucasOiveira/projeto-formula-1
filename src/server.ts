import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

// ==========================
// 🏎️ TEAMS (mais carros)
// ==========================
type Team = {
  id: number;
  name: string;
  base: string;
};

const teams: Team[] = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 4, name: "Ferrari", base: "Maranello, Italy" },
  { id: 5, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 6, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 7, name: "Alfa Romeo Racing", base: "Hinwil, Switzerland" },
  { id: 8, name: "RB (Racing Bulls)", base: "Faenza, Italy" },
  { id: 9, name: "Williams", base: "Grove, United Kingdom" },
  { id: 10, name: "Haas", base: "Kannapolis, United States" },
  { id: 11, name: "Andretti", base: "United States" },
  { id: 12, name: "Audi", base: "Germany" },
   // NOVOS CARROS
  { id: 13, name: "Cadillac", base: "United States" },
  { id: 14, name: "Toyota", base: "Japan" },
  { id: 15, name: "Porsche", base: "Germany" },
  { id: 16, name: "Honda Racing", base: "Japan" }
];

// ==========================
// 🏁 DRIVERS
// ==========================
type Driver = {
  id: number;
  name: string;
  team: string;
};

const drivers: Driver[] = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 3, name: "Lando Norris", team: "McLaren" },
  { id: 4, name: "Charles Leclerc", team: "Ferrari" },
  { id: 5, name: "George Russell", team: "Mercedes" },
  { id: 6, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 7, name: "Oscar Piastri", team: "McLaren" },
  { id: 8, name: "Carlos Sainz", team: "Williams" }
];

// ==========================
// 🔹 TYPES
// ==========================
type TeamQuery = {
  name?: string;
  country?: string;
};

type DriverQuery = {
  team?: string;
  name?: string; // 🔥 novo filtro
};

type DriverParams = {
  id: string;
};

// ==========================
// 🔹 TEAMS ROUTE
// ==========================
server.get<{ Querystring: TeamQuery }>("/teams", async (request, reply) => {
  const { name, country } = request.query;

  let result = teams;

  if (name) {
    result = result.filter(team =>
      team.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  if (country) {
    result = result.filter(team =>
      team.base.toLowerCase().includes(country.toLowerCase())
    );
  }

  return reply.status(200).send({
    total: result.length,
    teams: result
  });
});

// ==========================
// 🔹 DRIVERS ROUTE (com novo filtro)
// ==========================
server.get<{ Querystring: DriverQuery }>(
  "/drivers",
  async (request, reply) => {
    const { team, name } = request.query;

    let result = drivers;

    if (team) {
      result = result.filter(driver =>
        driver.team.toLowerCase().includes(team.toLowerCase())
      );
    }

    if (name) {
      result = result.filter(driver =>
        driver.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    return reply.status(200).send({
      total: result.length,
      drivers: result
    });
  }
);

// ==========================
// 🔹 DRIVER BY ID
// ==========================
server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, reply) => {
    const id = Number(request.params.id);

    if (isNaN(id)) {
      return reply.status(400).send({
        success: false,
        message: "Invalid ID"
      });
    }

    const driver = drivers.find(d => d.id === id);

    if (!driver) {
      return reply.status(404).send({
        success: false,
        message: "Driver not found"
      });
    }

    return reply.status(200).send({
      success: true,
      driver
    });
  }
);

// ==========================
// 🔹 START SERVER
// ==========================
server.listen({ port: 3333 }, (err, address) => {
  if (err) {
    server.log.error(err);
    process.exit(1);
  }

  console.log(`🚀 Server running at ${address}`);
});

// ==========================
// 🌐 LOCAIS PARA ACESSAR A API
// ==========================
//
// 🚀 BASE URL (local):
// http://localhost:3333
//
// 🏎️ TEAMS
// GET http://localhost:3333/teams
// GET http://localhost:3333/teams?name=ferrari
// GET http://localhost:3333/teams?country=uk
//
// 🏁 DRIVERS
// GET http://localhost:3333/drivers
// GET http://localhost:3333/drivers?team=mclaren
// GET http://localhost:3333/drivers?name=max
//
// 🆔 DRIVER POR ID
// GET http://localhost:3333/drivers/1
// GET http://localhost:3333/drivers/2
//
// ==========================
