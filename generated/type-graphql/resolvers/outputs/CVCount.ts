import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVCountSkillsArgs } from "./args/CVCountSkillsArgs";

@TypeGraphQL.ObjectType("CVCount", {})
export class CVCount {
  skills!: number;

  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    name: "skills",
    nullable: false
  })
  getSkills(@TypeGraphQL.Root() root: CVCount, @TypeGraphQL.Args() args: CVCountSkillsArgs): number {
    return root.skills;
  }
}
