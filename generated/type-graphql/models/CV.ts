import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../scalars";
import { Skill } from "../models/Skill";
import { User } from "../models/User";
import { CVCount } from "../resolvers/outputs/CVCount";

@TypeGraphQL.ObjectType("CV", {})
export class CV {
  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  id!: number;

  @TypeGraphQL.Field(_type => String, {
    nullable: false
  })
  name!: string;

  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  age!: number;

  @TypeGraphQL.Field(_type => String, {
    nullable: false
  })
  job!: string;

  @TypeGraphQL.Field(_type => Date, {
    nullable: false
  })
  createdAt!: Date;

  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  userId!: number;

  user?: User;

  skills?: Skill[];

  @TypeGraphQL.Field(_type => CVCount, {
    nullable: true
  })
  _count?: CVCount | null;
}
