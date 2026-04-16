import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { DateTimeWithAggregatesFilter } from "../inputs/DateTimeWithAggregatesFilter";
import { IntWithAggregatesFilter } from "../inputs/IntWithAggregatesFilter";
import { StringWithAggregatesFilter } from "../inputs/StringWithAggregatesFilter";

@TypeGraphQL.InputType("SkillScalarWhereWithAggregatesInput", {})
export class SkillScalarWhereWithAggregatesInput {
  @TypeGraphQL.Field(_type => [SkillScalarWhereWithAggregatesInput], {
    nullable: true
  })
  AND?: SkillScalarWhereWithAggregatesInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillScalarWhereWithAggregatesInput], {
    nullable: true
  })
  OR?: SkillScalarWhereWithAggregatesInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillScalarWhereWithAggregatesInput], {
    nullable: true
  })
  NOT?: SkillScalarWhereWithAggregatesInput[] | undefined;

  @TypeGraphQL.Field(_type => IntWithAggregatesFilter, {
    nullable: true
  })
  id?: IntWithAggregatesFilter | undefined;

  @TypeGraphQL.Field(_type => StringWithAggregatesFilter, {
    nullable: true
  })
  designation?: StringWithAggregatesFilter | undefined;

  @TypeGraphQL.Field(_type => DateTimeWithAggregatesFilter, {
    nullable: true
  })
  createdAt?: DateTimeWithAggregatesFilter | undefined;
}
