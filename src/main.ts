import "reflect-metadata";
import { createPubSub, createSchema, createYoga } from "graphql-yoga";
import { createServer } from "http";
import { resolvers } from "../generated/type-graphql";
import { buildSchema } from "type-graphql";
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

export type Context = {
  pubsub: ReturnType<typeof createPubSub>;
  prisma: PrismaClient;
};
export const pubsub= createPubSub();
export const schema= buildSchema({
    resolvers
});

function main(){
    const yoga=createYoga({schema, context: {pubsub,prisma}});
    const server=createServer(yoga);
    server.listen(4000, () => {
    console.log("Server running on http://localhost:4000/graphql");
  });
}
main();