import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { SkillCreateNestedManyWithoutCvsInput } from "../inputs/SkillCreateNestedManyWithoutCvsInput";
import { UserCreateNestedOneWithoutCvsInput } from "../inputs/UserCreateNestedOneWithoutCvsInput";

@TypeGraphQL.InputType("CVCreateInput", {})
export class CVCreateInput {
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

  @TypeGraphQL.Field(_type => SkillCreateNestedManyWithoutCvsInput, {
    nullable: true
  })
  skills?: SkillCreateNestedManyWithoutCvsInput | undefined;
}
