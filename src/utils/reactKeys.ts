/**
 * Utility function to generate unique React keys by combining a value with its index.
 * This prevents duplicate key errors when the same value appears multiple times in a list.
 * 
 * @param value - The value to use as the base for the key (string, number, or any value that can be converted to string)
 * @param index - The index of the item in the array
 * @returns A unique key string in the format "value-index"
 * 
 * @example
 * // In a map function:
 * items.map((item, index) => (
 *   <div key={getUniqueKey(item.id, index)}>{item.name}</div>
 * ))
 */
export function getUniqueKey(value: string | number | null | undefined, index: number): string {
  const valueStr = value != null ? String(value) : 'null';
  return `${valueStr}-${index}`;
}

/**
 * Alternative utility that automatically handles duplicate values by appending index.
 * Use this when you want to ensure uniqueness even if the base value is duplicated.
 * 
 * @param baseValue - The base value for the key
 * @param index - The index of the item
 * @param prefix - Optional prefix to add before the value
 * @returns A unique key string
 */
export function getUniqueKeyWithIndex(
  baseValue: string | number | null | undefined,
  index: number,
  prefix?: string
): string {
  const valueStr = baseValue != null ? String(baseValue) : 'null';
  const prefixStr = prefix ? `${prefix}-` : '';
  return `${prefixStr}${valueStr}-${index}`;
}

