import { pick } from '@xstd/pick';

/**
 * Construct a type with the properties of T except for those in type K.
 */
export function omit<GInput, GKey extends keyof any>(
  input: GInput,
  keys: Iterable<GKey>,
): Omit<GInput, GKey> {
  return pick<GInput, Exclude<keyof GInput, GKey>>(
    input,
    new Set<string>(Object.keys(input as object)).difference(
      keys instanceof Set ? keys : new Set<GKey>(keys),
    ) as Set<Exclude<keyof GInput, GKey>>,
  );

  // alternative implementation
  // return Object.fromEntries(
  //   new Set<string>(Object.keys(input as any))
  //     .difference(keys instanceof Set ? keys : new Set<GKey>(keys))
  //     .values()
  //     .map((key: string): [string, unknown] => {
  //       return [key, Reflect.get(input as any, key)];
  //     }),
  // ) as Omit<GInput, GKey>;
}
