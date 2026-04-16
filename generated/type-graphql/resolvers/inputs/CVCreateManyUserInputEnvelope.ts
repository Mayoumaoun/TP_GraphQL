import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVCreateManyUserInput } from "../inputs/CVCreateManyUserInput";

@TypeGraphQL.InputType("CVCreateManyUserInputEnvelope", {})
export class CVCreateManyUserInputEnvelope {
  @TypeGraphQL.Field(_type => [CVCreateManyUserInput], {
    nullable: false
  })
  data!: CVCreateManyUserInput[];

  @TypeGraphQL.Field(_type => Boolean, {
    nullable: true
  })
  skipDuplicates?: boolean | undefined;
}
