import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVListRelationFilter } from "../inputs/CVListRelationFilter";
import { DateTimeFilter } from "../inputs/DateTimeFilter";
import { SkillWhereInput } from "../inputs/SkillWhereInput";
import { StringFilter } from "../inputs/StringFilter";

@TypeGraphQL.InputType("SkillWhereUniqueInput", {})
export class SkillWhereUniqueInput {
  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: true
  })
  id?: number | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereInput], {
    nullable: true
  })
  AND?: SkillWhereInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereInput], {
    nullable: true
  })
  OR?: SkillWhereInput[] | undefined;

  @TypeGraphQL.Field(_type => [SkillWhereInput], {
    nullable: true
  })
  NOT?: SkillWhereInput[] | undefined;

  @TypeGraphQL.Field(_type => StringFilter, {
    nullable: true
  })
  designation?: StringFilter | undefined;

  @TypeGraphQL.Field(_type => DateTimeFilter, {
    nullable: true
  })
  createdAt?: DateTimeFilter | undefined;

  @TypeGraphQL.Field(_type => CVListRelationFilter, {
    nullable: true
  })
  cvs?: CVListRelationFilter | undefined;
}
