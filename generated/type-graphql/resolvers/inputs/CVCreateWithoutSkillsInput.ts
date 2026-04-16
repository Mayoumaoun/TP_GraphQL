import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { UserCreateNestedOneWithoutCvsInput } from "../inputs/UserCreateNestedOneWithoutCvsInput";

@TypeGraphQL.InputType("CVCreateWithoutSkillsInput", {})
export class CVCreateWithoutSkillsInput {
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
    nullable: true
  })
  createdAt?: Date | undefined;

  @TypeGraphQL.Field(_type => UserCreateNestedOneWithoutCvsInput, {
    nullable: false
  })
  user!: UserCreateNestedOneWithoutCvsInput;
}
