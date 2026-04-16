import { ClassType } from "type-graphql";
import * as tslib from "tslib";
import * as crudResolvers from "./resolvers/crud/resolvers-crud.index";
import * as argsTypes from "./resolvers/crud/args.index";
import * as actionResolvers from "./resolvers/crud/resolvers-actions.index";
import * as relationResolvers from "./resolvers/relations/resolvers.index";
import * as models from "./models";
import * as outputTypes from "./resolvers/outputs";
import * as inputTypes from "./resolvers/inputs";

export type MethodDecoratorOverrideFn = (decorators: MethodDecorator[]) => MethodDecorator[];

const crudResolversMap = {
  CV: crudResolvers.CVCrudResolver,
  User: crudResolvers.UserCrudResolver,
  Skill: crudResolvers.SkillCrudResolver
};
const actionResolversMap = {
  CV: {
    aggregateCV: actionResolvers.AggregateCVResolver,
    createManyCV: actionResolvers.CreateManyCVResolver,
    createOneCV: actionResolvers.CreateOneCVResolver,
    deleteManyCV: actionResolvers.DeleteManyCVResolver,
    deleteOneCV: actionResolvers.DeleteOneCVResolver,
    findFirstCV: actionResolvers.FindFirstCVResolver,
    findFirstCVOrThrow: actionResolvers.FindFirstCVOrThrowResolver,
    cVS: actionResolvers.FindManyCVResolver,
    cV: actionResolvers.FindUniqueCVResolver,
    getCV: actionResolvers.FindUniqueCVOrThrowResolver,
    groupByCV: actionResolvers.GroupByCVResolver,
    updateManyCV: actionResolvers.UpdateManyCVResolver,
    updateOneCV: actionResolvers.UpdateOneCVResolver,
    upsertOneCV: actionResolvers.UpsertOneCVResolver
  },
  User: {
    aggregateUser: actionResolvers.AggregateUserResolver,
    createManyUser: actionResolvers.CreateManyUserResolver,
    createOneUser: actionResolvers.CreateOneUserResolver,
    deleteManyUser: actionResolvers.DeleteManyUserResolver,
    deleteOneUser: actionResolvers.DeleteOneUserResolver,
    findFirstUser: actionResolvers.FindFirstUserResolver,
    findFirstUserOrThrow: actionResolvers.FindFirstUserOrThrowResolver,
    users: actionResolvers.FindManyUserResolver,
    user: actionResolvers.FindUniqueUserResolver,
    getUser: actionResolvers.FindUniqueUserOrThrowResolver,
    groupByUser: actionResolvers.GroupByUserResolver,
    updateManyUser: actionResolvers.UpdateManyUserResolver,
    updateOneUser: actionResolvers.UpdateOneUserResolver,
    upsertOneUser: actionResolvers.UpsertOneUserResolver
  },
  Skill: {
    aggregateSkill: actionResolvers.AggregateSkillResolver,
    createManySkill: actionResolvers.CreateManySkillResolver,
    createOneSkill: actionResolvers.CreateOneSkillResolver,
    deleteManySkill: actionResolvers.DeleteManySkillResolver,
    deleteOneSkill: actionResolvers.DeleteOneSkillResolver,
    findFirstSkill: actionResolvers.FindFirstSkillResolver,
    findFirstSkillOrThrow: actionResolvers.FindFirstSkillOrThrowResolver,
    skills: actionResolvers.FindManySkillResolver,
    skill: actionResolvers.FindUniqueSkillResolver,
    getSkill: actionResolvers.FindUniqueSkillOrThrowResolver,
    groupBySkill: actionResolvers.GroupBySkillResolver,
    updateManySkill: actionResolvers.UpdateManySkillResolver,
    updateOneSkill: actionResolvers.UpdateOneSkillResolver,
    upsertOneSkill: actionResolvers.UpsertOneSkillResolver
  }
};
const crudResolversInfo = {
  CV: ["aggregateCV", "createManyCV", "createOneCV", "deleteManyCV", "deleteOneCV", "findFirstCV", "findFirstCVOrThrow", "cVS", "cV", "getCV", "groupByCV", "updateManyCV", "updateOneCV", "upsertOneCV"],
  User: ["aggregateUser", "createManyUser", "createOneUser", "deleteManyUser", "deleteOneUser", "findFirstUser", "findFirstUserOrThrow", "users", "user", "getUser", "groupByUser", "updateManyUser", "updateOneUser", "upsertOneUser"],
  Skill: ["aggregateSkill", "createManySkill", "createOneSkill", "deleteManySkill", "deleteOneSkill", "findFirstSkill", "findFirstSkillOrThrow", "skills", "skill", "getSkill", "groupBySkill", "updateManySkill", "updateOneSkill", "upsertOneSkill"]
};
const argsInfo = {
  AggregateCVArgs: ["where", "orderBy", "cursor", "take", "skip"],
  CreateManyCVArgs: ["data", "skipDuplicates"],
  CreateOneCVArgs: ["data"],
  DeleteManyCVArgs: ["where"],
  DeleteOneCVArgs: ["where"],
  FindFirstCVArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindFirstCVOrThrowArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindManyCVArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindUniqueCVArgs: ["where"],
  FindUniqueCVOrThrowArgs: ["where"],
  GroupByCVArgs: ["where", "orderBy", "by", "having", "take", "skip"],
  UpdateManyCVArgs: ["data", "where"],
  UpdateOneCVArgs: ["data", "where"],
  UpsertOneCVArgs: ["where", "create", "update"],
  AggregateUserArgs: ["where", "orderBy", "cursor", "take", "skip"],
  CreateManyUserArgs: ["data", "skipDuplicates"],
  CreateOneUserArgs: ["data"],
  DeleteManyUserArgs: ["where"],
  DeleteOneUserArgs: ["where"],
  FindFirstUserArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindFirstUserOrThrowArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindManyUserArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindUniqueUserArgs: ["where"],
  FindUniqueUserOrThrowArgs: ["where"],
  GroupByUserArgs: ["where", "orderBy", "by", "having", "take", "skip"],
  UpdateManyUserArgs: ["data", "where"],
  UpdateOneUserArgs: ["data", "where"],
  UpsertOneUserArgs: ["where", "create", "update"],
  AggregateSkillArgs: ["where", "orderBy", "cursor", "take", "skip"],
  CreateManySkillArgs: ["data", "skipDuplicates"],
  CreateOneSkillArgs: ["data"],
  DeleteManySkillArgs: ["where"],
  DeleteOneSkillArgs: ["where"],
  FindFirstSkillArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindFirstSkillOrThrowArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindManySkillArgs: ["where", "orderBy", "cursor", "take", "skip", "distinct"],
  FindUniqueSkillArgs: ["where"],
  FindUniqueSkillOrThrowArgs: ["where"],
  GroupBySkillArgs: ["where", "orderBy", "by", "having", "take", "skip"],
  UpdateManySkillArgs: ["data", "where"],
  UpdateOneSkillArgs: ["data", "where"],
  UpsertOneSkillArgs: ["where", "create", "update"]
};

type ResolverModelNames = keyof typeof crudResolversMap;

type ModelResolverActionNames<
  TModel extends ResolverModelNames
> = keyof typeof crudResolversMap[TModel]["prototype"];

export type ResolverActionsConfig<
  TModel extends ResolverModelNames
> = Partial<Record<ModelResolverActionNames<TModel>, MethodDecorator[] | MethodDecoratorOverrideFn>>
  & {
    _all?: MethodDecorator[];
    _query?: MethodDecorator[];
    _mutation?: MethodDecorator[];
  };

export type ResolversEnhanceMap = {
  [TModel in ResolverModelNames]?: ResolverActionsConfig<TModel>;
};

export function applyResolversEnhanceMap(
  resolversEnhanceMap: ResolversEnhanceMap,
) {
  const mutationOperationPrefixes = [
    "createOne", "createMany", "createManyAndReturn", "deleteOne", "updateOne", "deleteMany", "updateMany", "upsertOne"
  ];
  for (const resolversEnhanceMapKey of Object.keys(resolversEnhanceMap)) {
    const modelName = resolversEnhanceMapKey as keyof typeof resolversEnhanceMap;
    const crudTarget = crudResolversMap[modelName].prototype;
    const resolverActionsConfig = resolversEnhanceMap[modelName]!;
    const actionResolversConfig = actionResolversMap[modelName];
    const allActionsDecorators = resolverActionsConfig._all;
    const resolverActionNames = crudResolversInfo[modelName as keyof typeof crudResolversInfo];
    for (const resolverActionName of resolverActionNames) {
      const maybeDecoratorsOrFn = resolverActionsConfig[
        resolverActionName as keyof typeof resolverActionsConfig
      ] as MethodDecorator[] | MethodDecoratorOverrideFn | undefined;
      const isWriteOperation = mutationOperationPrefixes.some(prefix => resolverActionName.startsWith(prefix));
      const operationKindDecorators = isWriteOperation ? resolverActionsConfig._mutation : resolverActionsConfig._query;
      const mainDecorators = [
        ...allActionsDecorators ?? [],
        ...operationKindDecorators ?? [],
      ]
      let decorators: MethodDecorator[];
      if (typeof maybeDecoratorsOrFn === "function") {
        decorators = maybeDecoratorsOrFn(mainDecorators);
      } else {
        decorators = [...mainDecorators, ...maybeDecoratorsOrFn ?? []];
      }
      const actionTarget = (actionResolversConfig[
        resolverActionName as keyof typeof actionResolversConfig
      ] as Function).prototype;
      tslib.__decorate(decorators, crudTarget, resolverActionName, null);
      tslib.__decorate(decorators, actionTarget, resolverActionName, null);
    }
  }
}

type ArgsTypesNames = keyof typeof argsTypes;

type ArgFieldNames<TArgsType extends ArgsTypesNames> = Exclude<
  keyof typeof argsTypes[TArgsType]["prototype"],
  number | symbol
>;

type ArgFieldsConfig<
  TArgsType extends ArgsTypesNames
> = FieldsConfig<ArgFieldNames<TArgsType>>;

export type ArgConfig<TArgsType extends ArgsTypesNames> = {
  class?: ClassDecorator[];
  fields?: ArgFieldsConfig<TArgsType>;
};

export type ArgsTypesEnhanceMap = {
  [TArgsType in ArgsTypesNames]?: ArgConfig<TArgsType>;
};

export function applyArgsTypesEnhanceMap(
  argsTypesEnhanceMap: ArgsTypesEnhanceMap,
) {
  for (const argsTypesEnhanceMapKey of Object.keys(argsTypesEnhanceMap)) {
    const argsTypeName = argsTypesEnhanceMapKey as keyof typeof argsTypesEnhanceMap;
    const typeConfig = argsTypesEnhanceMap[argsTypeName]!;
    const typeClass = argsTypes[argsTypeName];
    const typeTarget = typeClass.prototype;
    applyTypeClassEnhanceConfig(
      typeConfig,
      typeClass,
      typeTarget,
      argsInfo[argsTypeName as keyof typeof argsInfo],
    );
  }
}

const relationResolversMap = {
  CV: relationResolvers.CVRelationsResolver,
  User: relationResolvers.UserRelationsResolver,
  Skill: relationResolvers.SkillRelationsResolver
};
const relationResolversInfo = {
  CV: ["user", "skills"],
  User: ["cvs"],
  Skill: ["cvs"]
};

type RelationResolverModelNames = keyof typeof relationResolversMap;

type RelationResolverActionNames<
  TModel extends RelationResolverModelNames
> = keyof typeof relationResolversMap[TModel]["prototype"];

export type RelationResolverActionsConfig<TModel extends RelationResolverModelNames>
  = Partial<Record<RelationResolverActionNames<TModel>, MethodDecorator[] | MethodDecoratorOverrideFn>>
  & { _all?: MethodDecorator[] };

export type RelationResolversEnhanceMap = {
  [TModel in RelationResolverModelNames]?: RelationResolverActionsConfig<TModel>;
};

export function applyRelationResolversEnhanceMap(
  relationResolversEnhanceMap: RelationResolversEnhanceMap,
) {
  for (const relationResolversEnhanceMapKey of Object.keys(relationResolversEnhanceMap)) {
    const modelName = relationResolversEnhanceMapKey as keyof typeof relationResolversEnhanceMap;
    const relationResolverTarget = relationResolversMap[modelName].prototype;
    const relationResolverActionsConfig = relationResolversEnhanceMap[modelName]!;
    const allActionsDecorators = relationResolverActionsConfig._all ?? [];
    const relationResolverActionNames = relationResolversInfo[modelName as keyof typeof relationResolversInfo];
    for (const relationResolverActionName of relationResolverActionNames) {
      const maybeDecoratorsOrFn = relationResolverActionsConfig[
        relationResolverActionName as keyof typeof relationResolverActionsConfig
      ] as MethodDecorator[] | MethodDecoratorOverrideFn | undefined;
      let decorators: MethodDecorator[];
      if (typeof maybeDecoratorsOrFn === "function") {
        decorators = maybeDecoratorsOrFn(allActionsDecorators);
      } else {
        decorators = [...allActionsDecorators, ...maybeDecoratorsOrFn ?? []];
      }
      tslib.__decorate(decorators, relationResolverTarget, relationResolverActionName, null);
    }
  }
}

type TypeConfig = {
  class?: ClassDecorator[];
  fields?: FieldsConfig;
};

export type PropertyDecoratorOverrideFn = (decorators: PropertyDecorator[]) => PropertyDecorator[];

type FieldsConfig<TTypeKeys extends string = string> = Partial<
  Record<TTypeKeys, PropertyDecorator[] | PropertyDecoratorOverrideFn>
> & { _all?: PropertyDecorator[] };

function applyTypeClassEnhanceConfig<
  TEnhanceConfig extends TypeConfig,
  TType extends object
>(
  enhanceConfig: TEnhanceConfig,
  typeClass: ClassType<TType>,
  typePrototype: TType,
  typeFieldNames: string[]
) {
  if (enhanceConfig.class) {
    tslib.__decorate(enhanceConfig.class, typeClass);
  }
  if (enhanceConfig.fields) {
    const allFieldsDecorators = enhanceConfig.fields._all ?? [];
    for (const typeFieldName of typeFieldNames) {
      const maybeDecoratorsOrFn = enhanceConfig.fields[
        typeFieldName
      ] as PropertyDecorator[] | PropertyDecoratorOverrideFn | undefined;
      let decorators: PropertyDecorator[];
      if (typeof maybeDecoratorsOrFn === "function") {
        decorators = maybeDecoratorsOrFn(allFieldsDecorators);
      } else {
        decorators = [...allFieldsDecorators, ...maybeDecoratorsOrFn ?? []];
      }
      tslib.__decorate(decorators, typePrototype, typeFieldName, void 0);
    }
  }
}

const modelsInfo = {
  CV: ["id", "name", "age", "job", "createdAt", "userId"],
  User: ["id", "name", "email", "role", "createdAt"],
  Skill: ["id", "designation", "createdAt"]
};

type ModelNames = keyof typeof models;

type ModelFieldNames<TModel extends ModelNames> = Exclude<
  keyof typeof models[TModel]["prototype"],
  number | symbol
>;

type ModelFieldsConfig<TModel extends ModelNames> = FieldsConfig<
  ModelFieldNames<TModel>
>;

export type ModelConfig<TModel extends ModelNames> = {
  class?: ClassDecorator[];
  fields?: ModelFieldsConfig<TModel>;
};

export type ModelsEnhanceMap = {
  [TModel in ModelNames]?: ModelConfig<TModel>;
};

export function applyModelsEnhanceMap(modelsEnhanceMap: ModelsEnhanceMap) {
  for (const modelsEnhanceMapKey of Object.keys(modelsEnhanceMap)) {
    const modelName = modelsEnhanceMapKey as keyof typeof modelsEnhanceMap;
    const modelConfig = modelsEnhanceMap[modelName]!;
    const modelClass = models[modelName];
    const modelTarget = modelClass.prototype;
    applyTypeClassEnhanceConfig(
      modelConfig,
      modelClass,
      modelTarget,
      modelsInfo[modelName as keyof typeof modelsInfo],
    );
  }
}

const outputsInfo = {
  AggregateCV: ["_count", "_avg", "_sum", "_min", "_max"],
  CVGroupBy: ["id", "name", "age", "job", "createdAt", "userId", "_count", "_avg", "_sum", "_min", "_max"],
  AggregateUser: ["_count", "_avg", "_sum", "_min", "_max"],
  UserGroupBy: ["id", "name", "email", "role", "createdAt", "_count", "_avg", "_sum", "_min", "_max"],
  AggregateSkill: ["_count", "_avg", "_sum", "_min", "_max"],
  SkillGroupBy: ["id", "designation", "createdAt", "_count", "_avg", "_sum", "_min", "_max"],
  AffectedRowsOutput: ["count"],
  CVCount: ["skills"],
  CVCountAggregate: ["id", "name", "age", "job", "createdAt", "userId", "_all"],
  CVAvgAggregate: ["id", "age", "userId"],
  CVSumAggregate: ["id", "age", "userId"],
  CVMinAggregate: ["id", "name", "age", "job", "createdAt", "userId"],
  CVMaxAggregate: ["id", "name", "age", "job", "createdAt", "userId"],
  UserCount: ["cvs"],
  UserCountAggregate: ["id", "name", "email", "role", "createdAt", "_all"],
  UserAvgAggregate: ["id"],
  UserSumAggregate: ["id"],
  UserMinAggregate: ["id", "name", "email", "role", "createdAt"],
  UserMaxAggregate: ["id", "name", "email", "role", "createdAt"],
  SkillCount: ["cvs"],
  SkillCountAggregate: ["id", "designation", "createdAt", "_all"],
  SkillAvgAggregate: ["id"],
  SkillSumAggregate: ["id"],
  SkillMinAggregate: ["id", "designation", "createdAt"],
  SkillMaxAggregate: ["id", "designation", "createdAt"]
};

type OutputTypesNames = keyof typeof outputTypes;

type OutputTypeFieldNames<TOutput extends OutputTypesNames> = Exclude<
  keyof typeof outputTypes[TOutput]["prototype"],
  number | symbol
>;

type OutputTypeFieldsConfig<
  TOutput extends OutputTypesNames
> = FieldsConfig<OutputTypeFieldNames<TOutput>>;

export type OutputTypeConfig<TOutput extends OutputTypesNames> = {
  class?: ClassDecorator[];
  fields?: OutputTypeFieldsConfig<TOutput>;
};

export type OutputTypesEnhanceMap = {
  [TOutput in OutputTypesNames]?: OutputTypeConfig<TOutput>;
};

export function applyOutputTypesEnhanceMap(
  outputTypesEnhanceMap: OutputTypesEnhanceMap,
) {
  for (const outputTypeEnhanceMapKey of Object.keys(outputTypesEnhanceMap)) {
    const outputTypeName = outputTypeEnhanceMapKey as keyof typeof outputTypesEnhanceMap;
    const typeConfig = outputTypesEnhanceMap[outputTypeName]!;
    const typeClass = outputTypes[outputTypeName];
    const typeTarget = typeClass.prototype;
    applyTypeClassEnhanceConfig(
      typeConfig,
      typeClass,
      typeTarget,
      outputsInfo[outputTypeName as keyof typeof outputsInfo],
    );
  }
}

const inputsInfo = {
  CVWhereInput: ["AND", "OR", "NOT", "id", "name", "age", "job", "createdAt", "userId", "user", "skills"],
  CVOrderByWithRelationInput: ["id", "name", "age", "job", "createdAt", "userId", "user", "skills"],
  CVWhereUniqueInput: ["id", "AND", "OR", "NOT", "name", "age", "job", "createdAt", "userId", "user", "skills"],
  CVOrderByWithAggregationInput: ["id", "name", "age", "job", "createdAt", "userId", "_count", "_avg", "_max", "_min", "_sum"],
  CVScalarWhereWithAggregatesInput: ["AND", "OR", "NOT", "id", "name", "age", "job", "createdAt", "userId"],
  UserWhereInput: ["AND", "OR", "NOT", "id", "name", "email", "role", "createdAt", "cvs"],
  UserOrderByWithRelationInput: ["id", "name", "email", "role", "createdAt", "cvs"],
  UserWhereUniqueInput: ["id", "AND", "OR", "NOT", "name", "email", "role", "createdAt", "cvs"],
  UserOrderByWithAggregationInput: ["id", "name", "email", "role", "createdAt", "_count", "_avg", "_max", "_min", "_sum"],
  UserScalarWhereWithAggregatesInput: ["AND", "OR", "NOT", "id", "name", "email", "role", "createdAt"],
  SkillWhereInput: ["AND", "OR", "NOT", "id", "designation", "createdAt", "cvs"],
  SkillOrderByWithRelationInput: ["id", "designation", "createdAt", "cvs"],
  SkillWhereUniqueInput: ["id", "AND", "OR", "NOT", "designation", "createdAt", "cvs"],
  SkillOrderByWithAggregationInput: ["id", "designation", "createdAt", "_count", "_avg", "_max", "_min", "_sum"],
  SkillScalarWhereWithAggregatesInput: ["AND", "OR", "NOT", "id", "designation", "createdAt"],
  CVCreateInput: ["name", "age", "job", "createdAt", "user", "skills"],
  CVUpdateInput: ["name", "age", "job", "createdAt", "user", "skills"],
  CVCreateManyInput: ["id", "name", "age", "job", "createdAt", "userId"],
  CVUpdateManyMutationInput: ["name", "age", "job", "createdAt"],
  UserCreateInput: ["name", "email", "role", "createdAt", "cvs"],
  UserUpdateInput: ["name", "email", "role", "createdAt", "cvs"],
  UserCreateManyInput: ["id", "name", "email", "role", "createdAt"],
  UserUpdateManyMutationInput: ["name", "email", "role", "createdAt"],
  SkillCreateInput: ["designation", "createdAt", "cvs"],
  SkillUpdateInput: ["designation", "createdAt", "cvs"],
  SkillCreateManyInput: ["id", "designation", "createdAt"],
  SkillUpdateManyMutationInput: ["designation", "createdAt"],
  IntFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not"],
  StringFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "contains", "startsWith", "endsWith", "not"],
  DateTimeFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not"],
  UserRelationFilter: ["is", "isNot"],
  SkillListRelationFilter: ["every", "some", "none"],
  SkillOrderByRelationAggregateInput: ["_count"],
  CVCountOrderByAggregateInput: ["id", "name", "age", "job", "createdAt", "userId"],
  CVAvgOrderByAggregateInput: ["id", "age", "userId"],
  CVMaxOrderByAggregateInput: ["id", "name", "age", "job", "createdAt", "userId"],
  CVMinOrderByAggregateInput: ["id", "name", "age", "job", "createdAt", "userId"],
  CVSumOrderByAggregateInput: ["id", "age", "userId"],
  IntWithAggregatesFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not", "_count", "_avg", "_sum", "_min", "_max"],
  StringWithAggregatesFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "contains", "startsWith", "endsWith", "not", "_count", "_min", "_max"],
  DateTimeWithAggregatesFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not", "_count", "_min", "_max"],
  EnumRoleFilter: ["equals", "in", "notIn", "not"],
  CVListRelationFilter: ["every", "some", "none"],
  CVOrderByRelationAggregateInput: ["_count"],
  UserCountOrderByAggregateInput: ["id", "name", "email", "role", "createdAt"],
  UserAvgOrderByAggregateInput: ["id"],
  UserMaxOrderByAggregateInput: ["id", "name", "email", "role", "createdAt"],
  UserMinOrderByAggregateInput: ["id", "name", "email", "role", "createdAt"],
  UserSumOrderByAggregateInput: ["id"],
  EnumRoleWithAggregatesFilter: ["equals", "in", "notIn", "not", "_count", "_min", "_max"],
  SkillCountOrderByAggregateInput: ["id", "designation", "createdAt"],
  SkillAvgOrderByAggregateInput: ["id"],
  SkillMaxOrderByAggregateInput: ["id", "designation", "createdAt"],
  SkillMinOrderByAggregateInput: ["id", "designation", "createdAt"],
  SkillSumOrderByAggregateInput: ["id"],
  UserCreateNestedOneWithoutCvsInput: ["create", "connectOrCreate", "connect"],
  SkillCreateNestedManyWithoutCvsInput: ["create", "connectOrCreate", "connect"],
  StringFieldUpdateOperationsInput: ["set"],
  IntFieldUpdateOperationsInput: ["set", "increment", "decrement", "multiply", "divide"],
  DateTimeFieldUpdateOperationsInput: ["set"],
  UserUpdateOneRequiredWithoutCvsNestedInput: ["create", "connectOrCreate", "upsert", "connect", "update"],
  SkillUpdateManyWithoutCvsNestedInput: ["create", "connectOrCreate", "upsert", "set", "disconnect", "delete", "connect", "update", "updateMany", "deleteMany"],
  CVCreateNestedManyWithoutUserInput: ["create", "connectOrCreate", "createMany", "connect"],
  EnumRoleFieldUpdateOperationsInput: ["set"],
  CVUpdateManyWithoutUserNestedInput: ["create", "connectOrCreate", "upsert", "createMany", "set", "disconnect", "delete", "connect", "update", "updateMany", "deleteMany"],
  CVCreateNestedManyWithoutSkillsInput: ["create", "connectOrCreate", "connect"],
  CVUpdateManyWithoutSkillsNestedInput: ["create", "connectOrCreate", "upsert", "set", "disconnect", "delete", "connect", "update", "updateMany", "deleteMany"],
  NestedIntFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not"],
  NestedStringFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "contains", "startsWith", "endsWith", "not"],
  NestedDateTimeFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not"],
  NestedIntWithAggregatesFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not", "_count", "_avg", "_sum", "_min", "_max"],
  NestedFloatFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not"],
  NestedStringWithAggregatesFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "contains", "startsWith", "endsWith", "not", "_count", "_min", "_max"],
  NestedDateTimeWithAggregatesFilter: ["equals", "in", "notIn", "lt", "lte", "gt", "gte", "not", "_count", "_min", "_max"],
  NestedEnumRoleFilter: ["equals", "in", "notIn", "not"],
  NestedEnumRoleWithAggregatesFilter: ["equals", "in", "notIn", "not", "_count", "_min", "_max"],
  UserCreateWithoutCvsInput: ["name", "email", "role", "createdAt"],
  UserCreateOrConnectWithoutCvsInput: ["where", "create"],
  SkillCreateWithoutCvsInput: ["designation", "createdAt"],
  SkillCreateOrConnectWithoutCvsInput: ["where", "create"],
  UserUpsertWithoutCvsInput: ["update", "create", "where"],
  UserUpdateToOneWithWhereWithoutCvsInput: ["where", "data"],
  UserUpdateWithoutCvsInput: ["name", "email", "role", "createdAt"],
  SkillUpsertWithWhereUniqueWithoutCvsInput: ["where", "update", "create"],
  SkillUpdateWithWhereUniqueWithoutCvsInput: ["where", "data"],
  SkillUpdateManyWithWhereWithoutCvsInput: ["where", "data"],
  SkillScalarWhereInput: ["AND", "OR", "NOT", "id", "designation", "createdAt"],
  CVCreateWithoutUserInput: ["name", "age", "job", "createdAt", "skills"],
  CVCreateOrConnectWithoutUserInput: ["where", "create"],
  CVCreateManyUserInputEnvelope: ["data", "skipDuplicates"],
  CVUpsertWithWhereUniqueWithoutUserInput: ["where", "update", "create"],
  CVUpdateWithWhereUniqueWithoutUserInput: ["where", "data"],
  CVUpdateManyWithWhereWithoutUserInput: ["where", "data"],
  CVScalarWhereInput: ["AND", "OR", "NOT", "id", "name", "age", "job", "createdAt", "userId"],
  CVCreateWithoutSkillsInput: ["name", "age", "job", "createdAt", "user"],
  CVCreateOrConnectWithoutSkillsInput: ["where", "create"],
  CVUpsertWithWhereUniqueWithoutSkillsInput: ["where", "update", "create"],
  CVUpdateWithWhereUniqueWithoutSkillsInput: ["where", "data"],
  CVUpdateManyWithWhereWithoutSkillsInput: ["where", "data"],
  SkillUpdateWithoutCvsInput: ["designation", "createdAt"],
  CVCreateManyUserInput: ["id", "name", "age", "job", "createdAt"],
  CVUpdateWithoutUserInput: ["name", "age", "job", "createdAt", "skills"],
  CVUpdateWithoutSkillsInput: ["name", "age", "job", "createdAt", "user"]
};

type InputTypesNames = keyof typeof inputTypes;

type InputTypeFieldNames<TInput extends InputTypesNames> = Exclude<
  keyof typeof inputTypes[TInput]["prototype"],
  number | symbol
>;

type InputTypeFieldsConfig<
  TInput extends InputTypesNames
> = FieldsConfig<InputTypeFieldNames<TInput>>;

export type InputTypeConfig<TInput extends InputTypesNames> = {
  class?: ClassDecorator[];
  fields?: InputTypeFieldsConfig<TInput>;
};

export type InputTypesEnhanceMap = {
  [TInput in InputTypesNames]?: InputTypeConfig<TInput>;
};

export function applyInputTypesEnhanceMap(
  inputTypesEnhanceMap: InputTypesEnhanceMap,
) {
  for (const inputTypeEnhanceMapKey of Object.keys(inputTypesEnhanceMap)) {
    const inputTypeName = inputTypeEnhanceMapKey as keyof typeof inputTypesEnhanceMap;
    const typeConfig = inputTypesEnhanceMap[inputTypeName]!;
    const typeClass = inputTypes[inputTypeName];
    const typeTarget = typeClass.prototype;
    applyTypeClassEnhanceConfig(
      typeConfig,
      typeClass,
      typeTarget,
      inputsInfo[inputTypeName as keyof typeof inputsInfo],
    );
  }
}

