import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { DateTimeFilter } from "../inputs/DateTimeFilter";
import { IntFilter } from "../inputs/IntFilter";
import { StringFilter } from "../inputs/StringFilter";

@TypeGraphQL.InputType("SkillScalarWhereInput", {})
export class SkillScalarWhereInput {
  @TypeGraphQL.Field(_type => [SkillScalarWhereInput], {
    nullable: true
  })
  AND?: SkillScalarWhereInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillScalarWhereInput], {
    nullable: true
  })
  OR?: SkillScalarWhereInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillScalarWhereInput], {
    nullable: true
  })
  NOT?: SkillScalarWhereInput[] | undefined;

  @TypeGraphQL.Field(_type => IntFilter, {
    nullable: true
  })
  id?: IntFilter | undefined;

  @TypeGraphQL.Field(_type => StringFilter, {
    nullable: true
  })
  designation?: StringFilter | undefined;

  @TypeGraphQL.Field(_type => DateTimeFilter, {
    nullable: true
  })
  createdAt?: DateTimeFilter | undefined;
}
