import { createPubSub, createSchema, createYoga } from "graphql-yoga";
import { renderGraphiQL } from "@graphql-yoga/render-graphiql";
import { createServer } from "http";
import { DB } from "../Db/db";
import { CV, Query } from "./Query";
import { Mutation } from "./Mutation";
import { Subscription } from "./Subscription";

const fs= require("fs");
const path=require("path")

export type Context = {
  db: typeof DB;
  pubsub: ReturnType<typeof createPubSub>;
};
export const pubsub= createPubSub();
export const schema= createSchema<Context>({
    typeDefs: fs.readFileSync(
        path.join(__dirname, "./../schema/schema.graphql"), "utf-8"
    ),
    resolvers:{Query,CV,Mutation,Subscription}

});

function main(){
    const yoga=createYoga({schema, context: {db: DB, pubsub},renderGraphiQL});
    const server=createServer(yoga);
    server.listen(4000, () => {
    console.log("Server running on http://localhost:4000/graphql");
  });
}
main();