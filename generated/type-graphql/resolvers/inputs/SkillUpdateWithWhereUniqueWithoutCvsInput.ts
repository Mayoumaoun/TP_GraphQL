import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { SkillUpdateWithoutCvsInput } from "../inputs/SkillUpdateWithoutCvsInput";
import { SkillWhereUniqueInput } from "../inputs/SkillWhereUniqueInput";

@TypeGraphQL.InputType("SkillUpdateWithWhereUniqueWithoutCvsInput", {})
export class SkillUpdateWithWhereUniqueWithoutCvsInput {
  @TypeGraphQL.Field(_type => SkillWhereUniqueInput, {
    nullable: false
  })
  where!: SkillWhereUniqueInput;

  @TypeGraphQL.Field(_type => SkillUpdateWithoutCvsInput, {
    nullable: false
  })
  data!: SkillUpdateWithoutCvsInput;
}
