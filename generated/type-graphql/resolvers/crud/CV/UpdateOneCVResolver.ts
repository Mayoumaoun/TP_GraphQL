import * as TypeGraphQL from "type-graphql";
import type { GraphQLResolveInfo } from "graphql";
import { UpdateOneCVArgs } from "./args/UpdateOneCVArgs";
import { CV } from "../../../models/CV";
import { transformInfoIntoPrismaArgs, getPrismaFromContext, transformCountFieldIntoSelectRelationsCount } from "../../../helpers";

@TypeGraphQL.Resolver(_of => CV)
export class UpdateOneCVResolver {
  @TypeGraphQL.Mutation(_returns => CV, {
    nullable: true
  })
  async updateOneCV(@TypeGraphQL.Ctx() ctx: any, @TypeGraphQL.Info() info: GraphQLResolveInfo, @TypeGraphQL.Args() args: UpdateOneCVArgs): Promise<CV | null> {
    const { _count } = transformInfoIntoPrismaArgs(info);
    const cv = await getPrismaFromContext(ctx).cV.update({
      ...args,
      ...(_count && transformCountFieldIntoSelectRelationsCount(_count)),
    });
    if (cv) {
      ctx.pubsub.publish("CV_UPDATED", { cvUpdated: cv });
    }
    return cv;
  }
}
