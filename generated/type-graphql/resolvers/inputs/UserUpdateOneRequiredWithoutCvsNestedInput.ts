import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { UserCreateOrConnectWithoutCvsInput } from "../inputs/UserCreateOrConnectWithoutCvsInput";
import { UserCreateWithoutCvsInput } from "../inputs/UserCreateWithoutCvsInput";
import { UserUpdateToOneWithWhereWithoutCvsInput } from "../inputs/UserUpdateToOneWithWhereWithoutCvsInput";
import { UserUpsertWithoutCvsInput } from "../inputs/UserUpsertWithoutCvsInput";
import { UserWhereUniqueInput } from "../inputs/UserWhereUniqueInput";

@TypeGraphQL.InputType("UserUpdateOneRequiredWithoutCvsNestedInput", {})
export class UserUpdateOneRequiredWithoutCvsNestedInput {
  @TypeGraphQL.Field(_type => UserCreateWithoutCvsInput, {
    nullable: true
  })
  create?: UserCreateWithoutCvsInput | undefined;

  @TypeGraphQL.Field(_type => UserCreateOrConnectWithoutCvsInput, {
    nullable: true
  })
  connectOrCreate?: UserCreateOrConnectWithoutCvsInput | undefined;

  @TypeGraphQL.Field(_type => UserUpsertWithoutCvsInput, {
    nullable: true
  })
  upsert?: UserUpsertWithoutCvsInput | undefined;

  @TypeGraphQL.Field(_type => UserWhereUniqueInput, {
    nullable: true
  })
  connect?: UserWhereUniqueInput | undefined;

  @TypeGraphQL.Field(_type => UserUpdateToOneWithWhereWithoutCvsInput, {
    nullable: true
  })
  update?: UserUpdateToOneWithWhereWithoutCvsInput | undefined;
}
