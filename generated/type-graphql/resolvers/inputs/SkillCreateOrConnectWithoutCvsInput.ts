import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { SkillCreateWithoutCvsInput } from "../inputs/SkillCreateWithoutCvsInput";
import { SkillWhereUniqueInput } from "../inputs/SkillWhereUniqueInput";

@TypeGraphQL.InputType("SkillCreateOrConnectWithoutCvsInput", {})
export class SkillCreateOrConnectWithoutCvsInput {
  @TypeGraphQL.Field(_type => SkillWhereUniqueInput, {
    nullable: false
  })
  where!: SkillWhereUniqueInput;

  @TypeGraphQL.Field(_type => SkillCreateWithoutCvsInput, {
    nullable: false
  })
  create!: SkillCreateWithoutCvsInput;
}
