import { useEffect, useRef, useState } from 'react';

export const useDebounce = <V>(outerValue: V, ms: number) => {
	const [optimizedValue, setOptimizedValue] = useState<V>(outerValue);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		if (timeoutRef.current) clearTimeout(timeoutRef.current);

		timeoutRef.current = setTimeout(() => {
			setOptimizedValue(outerValue);
		}, ms);

		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		};
	}, [ms, outerValue]);

	return optimizedValue;
};
