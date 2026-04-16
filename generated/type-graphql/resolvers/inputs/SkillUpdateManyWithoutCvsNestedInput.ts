import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { SkillCreateOrConnectWithoutCvsInput } from "../inputs/SkillCreateOrConnectWithoutCvsInput";
import { SkillCreateWithoutCvsInput } from "../inputs/SkillCreateWithoutCvsInput";
import { SkillScalarWhereInput } from "../inputs/SkillScalarWhereInput";
import { SkillUpdateManyWithWhereWithoutCvsInput } from "../inputs/SkillUpdateManyWithWhereWithoutCvsInput";
import { SkillUpdateWithWhereUniqueWithoutCvsInput } from "../inputs/SkillUpdateWithWhereUniqueWithoutCvsInput";
import { SkillUpsertWithWhereUniqueWithoutCvsInput } from "../inputs/SkillUpsertWithWhereUniqueWithoutCvsInput";
import { SkillWhereUniqueInput } from "../inputs/SkillWhereUniqueInput";

@TypeGraphQL.InputType("SkillUpdateManyWithoutCvsNestedInput", {})
export class SkillUpdateManyWithoutCvsNestedInput {
  @TypeGraphQL.Field(_type => [SkillCreateWithoutCvsInput], {
    nullable: true
  })
  create?: SkillCreateWithoutCvsInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillCreateOrConnectWithoutCvsInput], {
    nullable: true
  })
  connectOrCreate?: SkillCreateOrConnectWithoutCvsInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillUpsertWithWhereUniqueWithoutCvsInput], {
    nullable: true
  })
  upsert?: SkillUpsertWithWhereUniqueWithoutCvsInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereUniqueInput], {
    nullable: true
  })
  set?: SkillWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereUniqueInput], {
    nullable: true
  })
  disconnect?: SkillWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereUniqueInput], {
    nullable: true
  })
  delete?: SkillWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereUniqueInput], {
    nullable: true
  })
  connect?: SkillWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillUpdateWithWhereUniqueWithoutCvsInput], {
    nullable: true
  })
  update?: SkillUpdateWithWhereUniqueWithoutCvsInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillUpdateManyWithWhereWithoutCvsInput], {
    nullable: true
  })
  updateMany?: SkillUpdateManyWithWhereWithoutCvsInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillScalarWhereInput], {
    nullable: true
  })
  deleteMany?: SkillScalarWhereInput[] | undefined;
}
