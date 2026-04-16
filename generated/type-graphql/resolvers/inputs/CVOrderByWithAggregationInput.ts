import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { Prisma } from "@prisma/client";
import { DecimalJSScalar } from "../../scalars";
import { CVAvgOrderByAggregateInput } from "../inputs/CVAvgOrderByAggregateInput";
import { CVCountOrderByAggregateInput } from "../inputs/CVCountOrderByAggregateInput";
import { CVMaxOrderByAggregateInput } from "../inputs/CVMaxOrderByAggregateInput";
import { CVMinOrderByAggregateInput } from "../inputs/CVMinOrderByAggregateInput";
import { CVSumOrderByAggregateInput } from "../inputs/CVSumOrderByAggregateInput";
import { SortOrder } from "../../enums/SortOrder";

@TypeGraphQL.InputType("CVOrderByWithAggregationInput", {})
export class CVOrderByWithAggregationInput {
  @TypeGraphQL.Field(_type => SortOrder, {
    nullable: true
  })
  id?: "asc" | "desc" | undefined;

  @TypeGraphQL.Field(_type => SortOrder, {
    nullable: true
  })
  name?: "asc" | "desc" | undefined;

  @TypeGraphQL.Field(_type => SortOrder, {
    nullable: true
  })
  age?: "asc" | "desc" | undefined;

  @TypeGraphQL.Field(_type => SortOrder, {
    nullable: true
  })
  job?: "asc" | "desc" | undefined;

  @TypeGraphQL.Field(_type => SortOrder, {
    nullable: true
  })
  createdAt?: "asc" | "desc" | undefined;

  @TypeGraphQL.Field(_type => SortOrder, {
    nullable: true
  })
  userId?: "asc" | "desc" | undefined;

  @TypeGraphQL.Field(_type => CVCountOrderByAggregateInput, {
    nullable: true
  })
  _count?: CVCountOrderByAggregateInput | undefined;

  @TypeGraphQL.Field(_type => CVAvgOrderByAggregateInput, {
    nullable: true
  })
  _avg?: CVAvgOrderByAggregateInput | undefined;

  @TypeGraphQL.Field(_type => CVMaxOrderByAggregateInput, {
    nullable: true
  })
  _max?: CVMaxOrderByAggregateInput | undefined;

  @TypeGraphQL.Field(_type => CVMinOrderByAggregateInput, {
    nullable: true
  })
  _min?: CVMinOrderByAggregateInput | undefined;

  @TypeGraphQL.Field(_type => CVSumOrderByAggregateInput, {
    nullable: true
  })
  _sum?: CVSumOrderByAggregateInput | undefined;
}
