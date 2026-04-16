import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVCreateWithoutUserInput } from "../inputs/CVCreateWithoutUserInput";
import { CVUpdateWithoutUserInput } from "../inputs/CVUpdateWithoutUserInput";
import { CVWhereUniqueInput } from "../inputs/CVWhereUniqueInput";

@TypeGraphQL.InputType("CVUpsertWithWhereUniqueWithoutUserInput", {})
export class CVUpsertWithWhereUniqueWithoutUserInput {
  @TypeGraphQL.Field(_type => CVWhereUniqueInput, {
    nullable: false
  })
  where!: CVWhereUniqueInput;

  @TypeGraphQL.Field(_type => CVUpdateWithoutUserInput, {
    nullable: false
  })
  update!: CVUpdateWithoutUserInput;

  @TypeGraphQL.Field(_type => CVCreateWithoutUserInput, {
    nullable: false
  })
  create!: CVCreateWithoutUserInput;
}
