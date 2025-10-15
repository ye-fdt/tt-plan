/**
 * Export interface of column table
 */
export interface ColumnTable {
  id: string;
  label: string;
  minWidth?: number;
  align?: "right" | "center" | "left";
  format?: (value: number) => string;
}
