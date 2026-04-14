import { Context } from "./main";

type SubscriptionResolver = {
  [key: string]: {
    subscribe: (_: unknown, __: unknown, context: Context) => AsyncIterable<any>;
    resolve: (payload: any) => any;
  };
};

const channels = ["ajoutCv", "updateCv", "deleteCv"];

export const Subscription: SubscriptionResolver = Object.fromEntries(
  channels.map((channel) => [
    channel,
    {
      subscribe: (_: unknown, __: unknown, { pubsub }: Context) =>
        pubsub.subscribe(channel),
      resolve: (payload: any) => payload.cv,
    },
  ])
);