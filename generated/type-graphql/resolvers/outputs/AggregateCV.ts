import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVAvgAggregate } from "../outputs/CVAvgAggregate";
import { CVCountAggregate } from "../outputs/CVCountAggregate";
import { CVMaxAggregate } from "../outputs/CVMaxAggregate";
import { CVMinAggregate } from "../outputs/CVMinAggregate";
import { CVSumAggregate } from "../outputs/CVSumAggregate";

@TypeGraphQL.ObjectType("AggregateCV", {})
export class AggregateCV {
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
