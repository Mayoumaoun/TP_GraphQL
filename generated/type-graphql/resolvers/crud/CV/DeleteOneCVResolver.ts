import * as TypeGraphQL from "type-graphql";
import type { GraphQLResolveInfo } from "graphql";
import { DeleteOneCVArgs } from "./args/DeleteOneCVArgs";
import { CV } from "../../../models/CV";
import { transformInfoIntoPrismaArgs, getPrismaFromContext, transformCountFieldIntoSelectRelationsCount } from "../../../helpers";

@TypeGraphQL.Resolver(_of => CV)
export class DeleteOneCVResolver {
  @TypeGraphQL.Mutation(_returns => CV, {
    nullable: true
  })
  async deleteOneCV(@TypeGraphQL.Ctx() ctx: any, @TypeGraphQL.Info() info: GraphQLResolveInfo, @TypeGraphQL.Args() args: DeleteOneCVArgs): Promise<CV | null> {
    const { _count } = transformInfoIntoPrismaArgs(info);
    const cv = await getPrismaFromContext(ctx).cV.findUnique({
      where: args.where,
      ...(_count && transformCountFieldIntoSelectRelationsCount(_count)),
    });
    if (cv) {
      await getPrismaFromContext(ctx).cV.delete({
        ...args,
        ...(_count && transformCountFieldIntoSelectRelationsCount(_count)),
      });
      ctx.pubsub.publish("CV_DELETED", { cvDeleted: cv });
    }
    return cv;
  }
}
