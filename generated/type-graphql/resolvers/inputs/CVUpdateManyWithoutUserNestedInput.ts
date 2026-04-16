import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVCreateManyUserInputEnvelope } from "../inputs/CVCreateManyUserInputEnvelope";
import { CVCreateOrConnectWithoutUserInput } from "../inputs/CVCreateOrConnectWithoutUserInput";
import { CVCreateWithoutUserInput } from "../inputs/CVCreateWithoutUserInput";
import { CVScalarWhereInput } from "../inputs/CVScalarWhereInput";
import { CVUpdateManyWithWhereWithoutUserInput } from "../inputs/CVUpdateManyWithWhereWithoutUserInput";
import { CVUpdateWithWhereUniqueWithoutUserInput } from "../inputs/CVUpdateWithWhereUniqueWithoutUserInput";
import { CVUpsertWithWhereUniqueWithoutUserInput } from "../inputs/CVUpsertWithWhereUniqueWithoutUserInput";
import { CVWhereUniqueInput } from "../inputs/CVWhereUniqueInput";

@TypeGraphQL.InputType("CVUpdateManyWithoutUserNestedInput", {})
export class CVUpdateManyWithoutUserNestedInput {
  @TypeGraphQL.Field(_type => [CVCreateWithoutUserInput], {
    nullable: true
  })
  create?: CVCreateWithoutUserInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVCreateOrConnectWithoutUserInput], {
    nullable: true
  })
  connectOrCreate?: CVCreateOrConnectWithoutUserInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVUpsertWithWhereUniqueWithoutUserInput], {
    nullable: true
  })
  upsert?: CVUpsertWithWhereUniqueWithoutUserInput[] | undefined;

  @TypeGraphQL.Field(_type => CVCreateManyUserInputEnvelope, {
    nullable: true
  })
  createMany?: CVCreateManyUserInputEnvelope | undefined;

  @TypeGraphQL.Field(_type => [CVWhereUniqueInput], {
    nullable: true
  })
  set?: CVWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVWhereUniqueInput], {
    nullable: true
  })
  disconnect?: CVWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVWhereUniqueInput], {
    nullable: true
  })
  delete?: CVWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVWhereUniqueInput], {
    nullable: true
  })
  connect?: CVWhereUniqueInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVUpdateWithWhereUniqueWithoutUserInput], {
    nullable: true
  })
  update?: CVUpdateWithWhereUniqueWithoutUserInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVUpdateManyWithWhereWithoutUserInput], {
    nullable: true
  })
  updateMany?: CVUpdateManyWithWhereWithoutUserInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVScalarWhereInput], {
    nullable: true
  })
  deleteMany?: CVScalarWhereInput[] | undefined;
}
