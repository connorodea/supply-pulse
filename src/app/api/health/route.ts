import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const timestamp = new Date().toISOString();

  let databaseStatus: "connected" | "disconnected" = "disconnected";
  let redisStatus: "connected" | "disconnected" = "disconnected";

  // Check PostgreSQL via Prisma
  try {
    await prisma.$queryRaw`SELECT 1`;
    databaseStatus = "connected";
  } catch {
    databaseStatus = "disconnected";
  }

  // Check Redis
  try {
    const redisUrl = process.env.REDIS_URL;
    if (redisUrl) {
      const url = new URL(redisUrl);
      const net = await import("net");

      await new Promise<void>((resolve, reject) => {
        const socket = net.createConnection(
          { host: url.hostname, port: Number(url.port) || 6379 },
          () => {
            socket.write("PING\r\n");
          }
        );

        socket.on("data", (data) => {
          const response = data.toString().trim();
          socket.end();
          if (response.includes("PONG")) {
            resolve();
          } else {
            reject(new Error(`Unexpected Redis response: ${response}`));
          }
        });

        socket.on("error", reject);
        socket.setTimeout(3000, () => {
          socket.destroy();
          reject(new Error("Redis connection timeout"));
        });
      });

      redisStatus = "connected";
    }
  } catch {
    redisStatus = "disconnected";
  }

  return NextResponse.json({
    status: "healthy",
    timestamp,
    version: "1.0.0",
    services: {
      database: databaseStatus,
      redis: redisStatus,
    },
  });
}
