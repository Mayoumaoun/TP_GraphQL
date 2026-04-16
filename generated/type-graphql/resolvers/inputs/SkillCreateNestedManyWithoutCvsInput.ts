import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { SkillCreateOrConnectWithoutCvsInput } from "../inputs/SkillCreateOrConnectWithoutCvsInput";
import { SkillCreateWithoutCvsInput } from "../inputs/SkillCreateWithoutCvsInput";
import { SkillWhereUniqueInput } from "../inputs/SkillWhereUniqueInput";

@TypeGraphQL.InputType("SkillCreateNestedManyWithoutCvsInput", {})
export class SkillCreateNestedManyWithoutCvsInput {
  @TypeGraphQL.Field(_type => [SkillCreateWithoutCvsInput], {
    nullable: true
  })
  create?: SkillCreateWithoutCvsInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillCreateOrConnectWithoutCvsInput], {
    nullable: true
  })
  connectOrCreate?: SkillCreateOrConnectWithoutCvsInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereUniqueInput], {
    nullable: true
  })
  connect?: SkillWhereUniqueInput[] | undefined;
}
