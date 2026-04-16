import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { SkillCountCvsArgs } from "./args/SkillCountCvsArgs";

@TypeGraphQL.ObjectType("SkillCount", {})
export class SkillCount {
  cvs!: number;

  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    name: "cvs",
    nullable: false
  })
  getCvs(@TypeGraphQL.Root() root: SkillCount, @TypeGraphQL.Args() args: SkillCountCvsArgs): number {
    return root.cvs;
  }
}
