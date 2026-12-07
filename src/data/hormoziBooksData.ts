import { HORMOZI_BOOKS_PART_A } from './hormoziBooksDataA';
import { HORMOZI_BOOKS_PART_B } from './hormoziBooksDataB';
import { HormoziBookSection } from './hormoziBooksTypes';

export * from './hormoziBooksTypes';
export { HORMOZI_BOOKS_PART_A } from './hormoziBooksDataA';
export { HORMOZI_BOOKS_PART_B } from './hormoziBooksDataB';

export const HORMOZI_BOOKS_LIBRARY: HormoziBookSection[] = [
  ...HORMOZI_BOOKS_PART_A,
  ...HORMOZI_BOOKS_PART_B,
];
