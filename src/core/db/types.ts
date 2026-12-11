import { Id, OptionalTablesSchema, OptionalValuesSchema, TablesSchema, Value } from 'tinybase/with-schemas';

export type SingleTableSchema = TablesSchema[''];

export type TableOf<T> = {
  [key: Id]: T;
};

export type AsId<Key> = Exclude<Key & Id, number>;

export type TableIdFromSchema<Schema extends OptionalTablesSchema> = AsId<keyof Schema>;

export type ValueIdFromSchema<Schema extends OptionalValuesSchema> = AsId<keyof Schema>;

export type ValueIsDefaultedFromSchema<
  Schema extends OptionalValuesSchema,
  ValueId extends ValueIdFromSchema<Schema>,
  Then,
  Else,
> = Schema[ValueId] extends { default: infer Default }
  ? [Default] extends [Value<Schema, ValueId>]
    ? Then
    : Else
  : Else;

export type ValueIsRequiredFromSchema<
  Schema extends OptionalValuesSchema,
  ValueId extends ValueIdFromSchema<Schema>,
  Then,
  Else,
> = Schema[ValueId] extends {
  required: true;
}
  ? Then
  : Else;

export type ValueIsPresentFromSchema<
  Schema extends OptionalValuesSchema,
  ValueId extends ValueIdFromSchema<Schema>,
  Then,
  Else,
> = ValueIsDefaultedFromSchema<Schema, ValueId, Then, ValueIsRequiredFromSchema<Schema, ValueId, Then, Else>>;

export type DefaultedValueFromSchema<Schema extends OptionalValuesSchema, ValueId extends ValueIdFromSchema<Schema>> =
  Value<Schema, ValueId> | ValueIsPresentFromSchema<Schema, ValueId, never, undefined>;

export type CellIdFromSchema<Schema extends OptionalTablesSchema, TableId extends TableIdFromSchema<Schema>> = AsId<
  keyof Schema[TableId]
>;

export type TypeWithId = {
  id: Id;
};
export type WithId<R> = {
  id: Id;
} & R;

export interface AnyData {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [k: string]: any;
}
