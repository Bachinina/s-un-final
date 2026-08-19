const MIN_PRODUCT_COUNT = 1;
const MAX_PRODUCT_COUNT = 99;

export const normalizeProductCount = (count: number, stock: number) =>
	Math.min(
		Math.max(count, MIN_PRODUCT_COUNT),
		Math.min(stock, MAX_PRODUCT_COUNT)
	);

export { MAX_PRODUCT_COUNT, MIN_PRODUCT_COUNT };
