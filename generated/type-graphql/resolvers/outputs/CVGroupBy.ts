import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVAvgAggregate } from "../outputs/CVAvgAggregate";
import { CVCountAggregate } from "../outputs/CVCountAggregate";
import { CVMaxAggregate } from "../outputs/CVMaxAggregate";
import { CVMinAggregate } from "../outputs/CVMinAggregate";
import { CVSumAggregate } from "../outputs/CVSumAggregate";

@TypeGraphQL.ObjectType("CVGroupBy", {})
export class CVGroupBy {
  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  id!: number;

  @TypeGraphQL.Field(_type => String, {
    nullable: false
  })
  name!: string;

  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  age!: number;

  @TypeGraphQL.Field(_type => String, {
    nullable: false
  })
  job!: string;

  @TypeGraphQL.Field(_type => Date, {
    nullable: false
  })
  createdAt!: Date;

  @TypeGraphQL.Field(_type => TypeGraphQL.Int, {
    nullable: false
  })
  userId!: number;

  @TypeGraphQL.Field(_type => CVCountAggregate, {
    nullable: true
  })
  _count!: CVCountAggregate | null;

  @TypeGraphQL.Field(_type => CVAvgAggregate, {
    nullable: true
  })
  _avg!: CVAvgAggregate | null;

  @TypeGraphQL.Field(_type => CVSumAggregate, {
    nullable: true
  })
  _sum!: CVSumAggregate | null;

  @TypeGraphQL.Field(_type => CVMinAggregate, {
    nullable: true
  })
  _min!: CVMinAggregate | null;

  @TypeGraphQL.Field(_type => CVMaxAggregate, {
    nullable: true
  })
  _max!: CVMaxAggregate | null;
}
