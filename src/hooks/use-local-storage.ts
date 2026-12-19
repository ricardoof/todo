import useLocalStorageImport from "use-local-storage";

const useLocalStorage =
	(useLocalStorageImport as unknown as { default?: typeof useLocalStorageImport })
		.default ?? useLocalStorageImport;

export default useLocalStorage;