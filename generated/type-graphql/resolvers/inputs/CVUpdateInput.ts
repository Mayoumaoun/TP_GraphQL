import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { DateTimeFieldUpdateOperationsInput } from "../inputs/DateTimeFieldUpdateOperationsInput";
import { IntFieldUpdateOperationsInput } from "../inputs/IntFieldUpdateOperationsInput";
import { SkillUpdateManyWithoutCvsNestedInput } from "../inputs/SkillUpdateManyWithoutCvsNestedInput";
import { StringFieldUpdateOperationsInput } from "../inputs/StringFieldUpdateOperationsInput";
import { UserUpdateOneRequiredWithoutCvsNestedInput } from "../inputs/UserUpdateOneRequiredWithoutCvsNestedInput";

@TypeGraphQL.InputType("CVUpdateInput", {})
export class CVUpdateInput {
  @TypeGraphQL.Field(_type => StringFieldUpdateOperationsInput, {
    nullable: true
  })
  name?: StringFieldUpdateOperationsInput | undefined;

  @TypeGraphQL.Field(_type => IntFieldUpdateOperationsInput, {
    nullable: true
  })
  age?: IntFieldUpdateOperationsInput | undefined;

  @TypeGraphQL.Field(_type => StringFieldUpdateOperationsInput, {
    nullable: true
  })
  job?: StringFieldUpdateOperationsInput | undefined;

  @TypeGraphQL.Field(_type => DateTimeFieldUpdateOperationsInput, {
    nullable: true
  })
  createdAt?: DateTimeFieldUpdateOperationsInput | undefined;

  @TypeGraphQL.Field(_type => UserUpdateOneRequiredWithoutCvsNestedInput, {
    nullable: true
  })
  user?: UserUpdateOneRequiredWithoutCvsNestedInput | undefined;

  @TypeGraphQL.Field(_type => SkillUpdateManyWithoutCvsNestedInput, {
    nullable: true
  })
  skills?: SkillUpdateManyWithoutCvsNestedInput | undefined;
}
