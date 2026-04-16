import * as TypeGraphQL from "type-graphql";
import * as GraphQLScalars from "graphql-scalars";
import { SkillCreateManyInput } from "../../../inputs/SkillCreateManyInput";

@TypeGraphQL.ArgsType()
export class CreateManySkillArgs {
  @TypeGraphQL.Field(_type => [SkillCreateManyInput], {
    nullable: false
  })
  data!: SkillCreateManyInput[];

  @TypeGraphQL.Field(_type => Boolean, {
    nullable: true
  })
  skipDuplicates?: boolean | undefined;
}
