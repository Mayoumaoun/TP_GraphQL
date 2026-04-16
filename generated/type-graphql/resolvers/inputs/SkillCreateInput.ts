import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVCreateNestedManyWithoutSkillsInput } from "../inputs/CVCreateNestedManyWithoutSkillsInput";

@TypeGraphQL.InputType("SkillCreateInput", {})
export class SkillCreateInput {
  @TypeGraphQL.Field(_type => String, {
    nullable: false
  })
  designation!: string;

  @TypeGraphQL.Field(_type => Date, {
    nullable: true
  })
  createdAt?: Date | undefined;

  @TypeGraphQL.Field(_type => CVCreateNestedManyWithoutSkillsInput, {
    nullable: true
  })
  cvs?: CVCreateNestedManyWithoutSkillsInput | undefined;
}
