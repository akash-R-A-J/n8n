export type FieldType = "text" | "number" | "password" | "email" | "date";

export interface FieldDataType {
  name: string;
  type: FieldType;
}