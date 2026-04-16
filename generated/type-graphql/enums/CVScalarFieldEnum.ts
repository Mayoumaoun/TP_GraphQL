import * as TypeGraphQL from "type-graphql";

export enum CVScalarFieldEnum {
  id = "id",
  name = "name",
  age = "age",
  job = "job",
  createdAt = "createdAt",
  userId = "userId"
}
TypeGraphQL.registerEnumType(CVScalarFieldEnum, {
  name: "CVScalarFieldEnum",
  description: undefined,
});
