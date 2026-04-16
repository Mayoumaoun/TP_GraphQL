import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { SkillAvgAggregate } from "../outputs/SkillAvgAggregate";
import { SkillCountAggregate } from "../outputs/SkillCountAggregate";
import { SkillMaxAggregate } from "../outputs/SkillMaxAggregate";
import { SkillMinAggregate } from "../outputs/SkillMinAggregate";
import { SkillSumAggregate } from "../outputs/SkillSumAggregate";

@TypeGraphQL.ObjectType("SkillGroupBy", {})
export class SkillGroupBy {
  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  id!: number;

  @TypeGraphQL.Field(_type => String, {
    nullable: false
  })
  designation!: string;

  @TypeGraphQL.Field(_type => Date, {
    nullable: false
  })
  createdAt!: Date;

  @TypeGraphQL.Field(_type => SkillCountAggregate, {
    nullable: true
  })
  _count!: SkillCountAggregate | null;

  @TypeGraphQL.Field(_type => SkillAvgAggregate, {
    nullable: true
  })
  _avg!: SkillAvgAggregate | null;

  @TypeGraphQL.Field(_type => SkillSumAggregate, {
    nullable: true
  })
  _sum!: SkillSumAggregate | null;

  @TypeGraphQL.Field(_type => SkillMinAggregate, {
    nullable: true
  })
  _min!: SkillMinAggregate | null;

  @TypeGraphQL.Field(_type => SkillMaxAggregate, {
    nullable: true
  })
  _max!: SkillMaxAggregate | null;
}
