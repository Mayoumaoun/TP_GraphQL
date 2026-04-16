import * as TypeGraphQL from "type-graphql";
import type { GraphQLResolveInfo } from "graphql";
import { CreateOneCVArgs } from "./args/CreateOneCVArgs";
import { CV } from "../../../models/CV";
import { transformInfoIntoPrismaArgs, getPrismaFromContext, transformCountFieldIntoSelectRelationsCount } from "../../../helpers";

@TypeGraphQL.Resolver(_of => CV)
export class CreateOneCVResolver {
  @TypeGraphQL.Mutation(_returns => CV, {
    nullable: false
  })
  async createOneCV(@TypeGraphQL.Ctx() ctx: any, @TypeGraphQL.Info() info: GraphQLResolveInfo, @TypeGraphQL.Args() args: CreateOneCVArgs): Promise<CV> {
    const { _count } = transformInfoIntoPrismaArgs(info);
    const cv = await getPrismaFromContext(ctx).cV.create({
      ...args,
      ...(_count && transformCountFieldIntoSelectRelationsCount(_count)),
    });
    ctx.pubsub.publish("CV_CREATED", { cvCreated: cv });
    return cv;
  }
}
