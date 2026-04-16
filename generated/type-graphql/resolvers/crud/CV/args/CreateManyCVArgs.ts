import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { CVCreateManyInput } from "../../../inputs/CVCreateManyInput";

@TypeGraphQL.ArgsType()
export class CreateManyCVArgs {
  @TypeGraphQL.Field(_type => [CVCreateManyInput], {
    nullable: false
  })
  data!: CVCreateManyInput[];

  @TypeGraphQL.Field(_type => Boolean, {
    nullable: true
  })
  skipDuplicates?: boolean | undefined;
}
