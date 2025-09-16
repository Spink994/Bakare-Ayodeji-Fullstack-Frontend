/* eslint-disable @typescript-eslint/no-explicit-any */
/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/

export const zustand_helper = {
	storage: {
		/**
        |--------------------------------------------------
        | Gets the item
        |--------------------------------------------------
        */
		getItem: <TData>(name: string) => {
			const value = localStorage.getItem(name);
			return JSON.parse(value as any) as TData;
		},

		/**
        |--------------------------------------------------
        | Sets the item
        |--------------------------------------------------
        */
		setItem: <T>(name: string, value: T | string) => {
			localStorage.setItem(name, typeof value === 'string' ? value : JSON.stringify(value));
		},

		/**
        |--------------------------------------------------
        | Removes the item
        |--------------------------------------------------
        */
		removeItem: (name: string) => {
			localStorage.removeItem(name);
		},
	},
};
