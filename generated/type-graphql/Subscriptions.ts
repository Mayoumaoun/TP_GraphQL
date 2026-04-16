import * as TypeGraphQL from "type-graphql";
import { CV } from "./models";

// @TypeGraphQL.Resolver()
// export class CVSubscriptionsResolver {
//   @TypeGraphQL.Subscription(_returns => CV, {
//     topics: "CV_CREATED"
//   })
//   cvCreated(@TypeGraphQL.Root() payload: { cvCreated: CV }): CV {
//     return payload.cvCreated;
//   }

//   @TypeGraphQL.Subscription(_returns => CV, {
//     topics: "CV_UPDATED"
//   })
//   cvUpdated(@TypeGraphQL.Root() payload: { cvUpdated: CV }): CV {
//     return payload.cvUpdated;
//   }

//   @TypeGraphQL.Subscription(_returns => CV, {
//     topics: "CV_DELETED"
//   })
//   cvDeleted(@TypeGraphQL.Root() payload: { cvDeleted: CV }): CV {
//     return payload.cvDeleted;
//   }
// }

function genericSubscriptionFactory<T extends Object>(modelClass: new ()=> T, modelName: string): new ()=> any {
    @TypeGraphQL.Resolver()
    class GenericSubscriptionResolver {
        @TypeGraphQL.Subscription(_returns => modelClass, { topics: `${modelName}_CREATED` })
        [modelName.toLowerCase() + 'Created'](@TypeGraphQL.Root() payload: Record<string, T>): T {
            return payload[modelName.toLowerCase() + 'Created'];
        }

        @TypeGraphQL.Subscription(_returns => modelClass, { topics: `${modelName}_UPDATED` })
        [modelName.toLowerCase() + 'Updated'](@TypeGraphQL.Root() payload: Record<string, T>): T {
            return payload[modelName.toLowerCase() + 'Updated'];
        }

        @TypeGraphQL.Subscription(_returns => modelClass, { topics: `${modelName}_DELETED` })
        [modelName.toLowerCase() + 'Deleted'](@TypeGraphQL.Root() payload: Record<string, T>): T {
            return payload[modelName.toLowerCase() + 'Deleted'];
        }
  }

  return GenericSubscriptionResolver;
}

const CVSubscriptionResolver = genericSubscriptionFactory(CV, 'CV');
export { CVSubscriptionResolver };