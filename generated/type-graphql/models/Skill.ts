import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../scalars";
import { CV } from "../models/CV";
import { SkillCount } from "../resolvers/outputs/SkillCount";

@TypeGraphQL.ObjectType("Skill", {})
export class Skill {
  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  id!: number;

  @TypeGraphQL.Field(_type => String, {
    nullable: false
  })
  designation!: string;

  @TypeGraphQL.Field(_type => Date, {
    nullable: false
  })
  createdAt!: Date;

  cvs?: CV[];

  @TypeGraphQL.Field(_type => SkillCount, {
    nullable: true
  })
  _count?: SkillCount | null;
}
