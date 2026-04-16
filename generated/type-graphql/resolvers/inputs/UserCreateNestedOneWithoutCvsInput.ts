import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { UserCreateOrConnectWithoutCvsInput } from "../inputs/UserCreateOrConnectWithoutCvsInput";
import { UserCreateWithoutCvsInput } from "../inputs/UserCreateWithoutCvsInput";
import { UserWhereUniqueInput } from "../inputs/UserWhereUniqueInput";

@TypeGraphQL.InputType("UserCreateNestedOneWithoutCvsInput", {})
export class UserCreateNestedOneWithoutCvsInput {
  @TypeGraphQL.Field(_type => UserCreateWithoutCvsInput, {
    nullable: true
  })
  create?: UserCreateWithoutCvsInput | undefined;

  @TypeGraphQL.Field(_type => UserCreateOrConnectWithoutCvsInput, {
    nullable: true
  })
  connectOrCreate?: UserCreateOrConnectWithoutCvsInput | undefined;

  @TypeGraphQL.Field(_type => UserWhereUniqueInput, {
    nullable: true
  })
  connect?: UserWhereUniqueInput | undefined;
}
