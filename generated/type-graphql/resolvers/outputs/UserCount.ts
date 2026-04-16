import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { UserCountCvsArgs } from "./args/UserCountCvsArgs";

@TypeGraphQL.ObjectType("UserCount", {})
export class UserCount {
  cvs!: number;

  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    name: "cvs",
    nullable: false
  })
  getCvs(@TypeGraphQL.Root() root: UserCount, @TypeGraphQL.Args() args: UserCountCvsArgs): number {
    return root.cvs;
  }
}
