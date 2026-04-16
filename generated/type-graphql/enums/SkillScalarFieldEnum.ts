import * as TypeGraphQL from "type-graphql";

export enum SkillScalarFieldEnum {
  id = "id",
  designation = "designation",
  createdAt = "createdAt"
}
TypeGraphQL.registerEnumType(SkillScalarFieldEnum, {
  name: "SkillScalarFieldEnum",
  description: undefined,
});
