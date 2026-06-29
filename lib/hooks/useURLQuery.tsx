import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { modifySearchParams } from "@/lib/utils";

export function useURLQuery(
  key: any,
  defaultValue = "",
  delay = 0
): [string, (value: string) => void] {
  const searchParams = useSearchParams();
  const router = useRouter();
  const keyValue = searchParams.get(key) ?? defaultValue;
  const [value, setValue] = useState(keyValue);

  useEffect(() => {
    // Skip pushing when value already matches the URL (e.g. on mount, or
    // when the URL changed because of someone else's update).
    if ((searchParams.get(key) ?? defaultValue) === value) return;

    const timeout = setTimeout(() => {
      const newParams = modifySearchParams(searchParams.toString(), {
        [key]: value,
      });
      router.push(`?${newParams}`);
    }, delay);

    return () => clearTimeout(timeout);
    // Intentionally only re-run when `value` changes. Depending on
    // `searchParams` here would re-fire the effect on every push and cause an
    // infinite navigation loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return [value, setValue];
}
