import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { UserCreateWithoutCvsInput } from "../inputs/UserCreateWithoutCvsInput";
import { UserUpdateWithoutCvsInput } from "../inputs/UserUpdateWithoutCvsInput";
import { UserWhereInput } from "../inputs/UserWhereInput";

@TypeGraphQL.InputType("UserUpsertWithoutCvsInput", {})
export class UserUpsertWithoutCvsInput {
  @TypeGraphQL.Field(_type => UserUpdateWithoutCvsInput, {
    nullable: false
  })
  update!: UserUpdateWithoutCvsInput;

  @TypeGraphQL.Field(_type => UserCreateWithoutCvsInput, {
    nullable: false
  })
  create!: UserCreateWithoutCvsInput;

  @TypeGraphQL.Field(_type => UserWhereInput, {
    nullable: true
  })
  where?: UserWhereInput | undefined;
}
