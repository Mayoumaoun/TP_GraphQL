import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVCreateManyUserInputEnvelope } from "../inputs/CVCreateManyUserInputEnvelope";
import { CVCreateOrConnectWithoutUserInput } from "../inputs/CVCreateOrConnectWithoutUserInput";
import { CVCreateWithoutUserInput } from "../inputs/CVCreateWithoutUserInput";
import { CVWhereUniqueInput } from "../inputs/CVWhereUniqueInput";

@TypeGraphQL.InputType("CVCreateNestedManyWithoutUserInput", {})
export class CVCreateNestedManyWithoutUserInput {
  @TypeGraphQL.Field(_type => [CVCreateWithoutUserInput], {
    nullable: true
  })
  create?: CVCreateWithoutUserInput[] | undefined;

  @TypeGraphQL.Field(_type => [CVCreateOrConnectWithoutUserInput], {
    nullable: true
  })
  connectOrCreate?: CVCreateOrConnectWithoutUserInput[] | undefined;

  @TypeGraphQL.Field(_type => CVCreateManyUserInputEnvelope, {
    nullable: true
  })
  createMany?: CVCreateManyUserInputEnvelope | undefined;

  @TypeGraphQL.Field(_type => [CVWhereUniqueInput], {
    nullable: true
  })
  connect?: CVWhereUniqueInput[] | undefined;
}
