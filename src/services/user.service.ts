/* eslint-disable @typescript-eslint/no-explicit-any */
/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import { useRouter } from 'next/navigation';
import { InfiniteData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/
import axiosInstance from '@/lib/axiosInstance';
import notificationUtils from '@/utils/notification.utils';

/**
|--------------------------------------------------
| Product interface
|--------------------------------------------------
*/
export interface Product {
	id: string;
	name: string;
	price: number;
	stock: number;
	createdAt: Date;
	updatedAt: Date;
	imageUrl: string | null;
	description: string | null;
	status: 'ACTIVE' | 'INACTIVE';
}
/**
|--------------------------------------------------
| Product response interface
|--------------------------------------------------
*/
interface ProductResponse {
	page: number;
	total: number;
	limit: number;
	items: Product[];
}

/**
|--------------------------------------------------
| Wishlist
|--------------------------------------------------
*/
interface WishlistResponse {
	id: string;
	page: number;
	limit: number;
	total: number;
	userId: string;
	createdAt: Date;
	productId: string;
	product: Product[];
}

/**
|--------------------------------------------------
| Order Item
|--------------------------------------------------
*/
interface OrderItem {
	id: string;
	price: number;
	orderId: string;
	quantity: number;
	product: Product;
	productId: string;
}

export interface Order {
	id: string;
	total: number;
	userId: string;
	createdAt: Date;
	updatedAt: Date;
	items: OrderItem[];
	status: 'PAID' | 'PENDING';
}

/**
|--------------------------------------------------
| Orders response
|--------------------------------------------------
*/
interface OrderResponse {
	page: number;
	limit: number;
	data: Order[];
	total: number;
	message: string;
	totalPages: number;
}

/**
|--------------------------------------------------
| Cart
|--------------------------------------------------
*/
export interface CartItemWithSubtotal {
	id: string;
	price: number;
	cartId: string;
	quantity: number;
	subTotal: number;
	product: Product;
	productId: string;
	orderItemId: string | null;
}

export interface CartWithTotal {
	id: string;
	userId: string;
	createdAt: Date;
	updatedAt: Date;
	cartTotal: number;
	status: 'ACTIVE' | 'ABANDONED';
	items: CartItemWithSubtotal[];
}

export interface CreateProduct {
	id?: string;
	name?: string;
	price?: number;
	stock?: number;
	imageUrl?: string;
	description?: string;
}

/**
|--------------------------------------------------
| Gets products
|--------------------------------------------------
*/
export const useGetProducts = (filters: { search?: string; page?: number; limit: number }) => {
	return useInfiniteQuery<ProductResponse, Error, InfiniteData<ProductResponse>>({
		/**
		|--------------------------------------------------
		| Cache key
		|--------------------------------------------------
		*/
		queryKey: ['products_', filters],

		/**
		|--------------------------------------------------
		| Initial page is always 1
		|--------------------------------------------------
		*/
		initialPageParam: 1,

		/**
		|--------------------------------------------------
		| Fetch function
		|--------------------------------------------------
		*/
		queryFn: async ({ pageParam }): Promise<ProductResponse> => {
			const response = await axiosInstance.get('/products', {
				params: { ...filters, page: pageParam },
			});
			return response.data;
		},

		/**
		|--------------------------------------------------
		| Find next page
		|--------------------------------------------------
		*/
		getNextPageParam: (lastPage) => {
			const { page, limit, total } = lastPage;
			const maxPage = Math.ceil(total / limit);
			return page < maxPage ? page + 1 : undefined;
		},
	});
};

/**
|--------------------------------------------------
| Gets products
|--------------------------------------------------
*/
export const useGetProductsAdmin = (filters: { search?: string; page?: number; limit: number }) => {
	return useInfiniteQuery<ProductResponse, Error, InfiniteData<ProductResponse>>({
		/**
		|--------------------------------------------------
		| Cache key
		|--------------------------------------------------
		*/
		queryKey: ['products_admin', filters],

		/**
		|--------------------------------------------------
		| Initial page is always 1
		|--------------------------------------------------
		*/
		initialPageParam: 1,

		/**
		|--------------------------------------------------
		| Fetch function
		|--------------------------------------------------
		*/
		queryFn: async ({ pageParam }): Promise<ProductResponse> => {
			const response = await axiosInstance.get('/admin/products', {
				params: { ...filters, page: pageParam },
			});
			return response.data;
		},

		/**
		|--------------------------------------------------
		| Find next page
		|--------------------------------------------------
		*/
		getNextPageParam: (lastPage) => {
			const { page, limit, total } = lastPage;
			const maxPage = Math.ceil(total / limit);
			return page < maxPage ? page + 1 : undefined;
		},
	});
};

/**
|--------------------------------------------------
| Gets a product
|--------------------------------------------------
*/
export const useGetProduct = (id: string) => {
	/**
	|--------------------------------------------------
	| Query
	|--------------------------------------------------
	*/
	return useQuery<any, Error, Product>({
		/**
		|--------------------------------------------------
		| ...
		|--------------------------------------------------
		*/
		queryKey: ['product__'],

		/**
		|--------------------------------------------------
		| ...
		|--------------------------------------------------
		*/
		queryFn: async () => {
			const response = await axiosInstance.get(`/products/${id}`);
			return response.data;
		},
	});
};

/**
|--------------------------------------------------
| Gets the users cart
|--------------------------------------------------
*/
export const useGetCart = () => {
	return useQuery<any, Error, CartWithTotal[]>({
		/**
		|--------------------------------------------------
		| Query key
		|--------------------------------------------------
		*/
		queryKey: ['cart_'],

		/**
		|--------------------------------------------------
		| Query function
		|--------------------------------------------------
		*/
		queryFn: async () => {
			const response = await axiosInstance.get('/cart');
			return response.data;
		},
	});
};

/**
|--------------------------------------------------
| Gets the users wishlist
|--------------------------------------------------
*/
export const useGetWishlist = (filters: { page?: number; limit: number }) => {
	return useInfiniteQuery<WishlistResponse, Error, InfiniteData<WishlistResponse>>({
		/**
		|--------------------------------------------------
		| Cache key
		|--------------------------------------------------
		*/
		queryKey: ['wishlist_', filters],

		/**
		|--------------------------------------------------
		| Initial page is always 1
		|--------------------------------------------------
		*/
		initialPageParam: 1,

		/**
		|--------------------------------------------------
		| Fetch function
		|--------------------------------------------------
		*/
		queryFn: async ({ pageParam }): Promise<WishlistResponse> => {
			const response = await axiosInstance.get('/wishlist', {
				params: { ...filters, page: pageParam },
			});
			return response.data;
		},

		/**
		|--------------------------------------------------
		| Find next page
		|--------------------------------------------------
		*/
		getNextPageParam: (lastPage) => {
			const { page, limit, total } = lastPage;
			const maxPage = Math.ceil(total / limit);
			return page < maxPage ? page + 1 : undefined;
		},
	});
};

/**
|--------------------------------------------------
| Adds an item to wishlist
|--------------------------------------------------
*/
export const useAddToWishlist = () => {
	const queryClient = useQueryClient();

	return useMutation<any, Error, { productId: string }>({
		/**
        |--------------------------------------------------
        | Mutation function
        |--------------------------------------------------
        */
		mutationFn: async (payload) => {
			const response = axiosInstance.post(`/wishlist/${payload.productId}`, payload);
			return response;
		},

		/**
        |--------------------------------------------------
        | OnSuccess
        |--------------------------------------------------
        */
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['wishlist_'] });
			notificationUtils.success('Item added to wishlist successfully');
		},

		/**
        |--------------------------------------------------
        | Is Error
        |--------------------------------------------------
        */
		onError: (error: any) => {
			notificationUtils.error(error);
		},
	});
};

/**
|--------------------------------------------------
| Updates the cart item
|--------------------------------------------------
*/
export const useUpdateCartItem = () => {
	const queryClient = useQueryClient();

	return useMutation<any, Error, { itemId: string; quantity: number; cartId: string }>({
		/**
        |--------------------------------------------------
        | Mutation function
        |--------------------------------------------------
        */
		mutationFn: async (payload) => {
			const response = axiosInstance.patch(`/cart/${payload.itemId}`, payload);
			return response;
		},

		/**
        |--------------------------------------------------
        | OnSuccess
        |--------------------------------------------------
        */
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['cart_'] });
			notificationUtils.success('Item updated successfully');
		},

		/**
        |--------------------------------------------------
        | Is Error
        |--------------------------------------------------
        */
		onError: (error: any) => {
			notificationUtils.error(error);
		},
	});
};

/**
|--------------------------------------------------
| Adds an item to cart
|--------------------------------------------------
*/
export const useAddToCart = () => {
	const queryClient = useQueryClient();

	return useMutation<any, Error, { productId: string; quantity: number }>({
		/**
        |--------------------------------------------------
        | Mutation function
        |--------------------------------------------------
        */
		mutationFn: async (payload) => {
			const response = axiosInstance.post('/cart', payload);
			return response;
		},

		/**
        |--------------------------------------------------
        | OnSuccess
        |--------------------------------------------------
        */
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['cart_'] });
			notificationUtils.success('Item added to cart successfully');
		},

		/**
        |--------------------------------------------------
        | Is Error
        |--------------------------------------------------
        */
		onError: (error: any) => {
			notificationUtils.error(error);
		},
	});
};

/**
|--------------------------------------------------
| Removes an item to cart
|--------------------------------------------------
*/
export const useRemoveCartItem = (itemId: string) => {
	const queryClient = useQueryClient();

	return useMutation<any, Error>({
		/**
        |--------------------------------------------------
        | Mutation function
        |--------------------------------------------------
        */
		mutationFn: async () => {
			const response = axiosInstance.delete(`/cart/${itemId}`);
			return response;
		},

		/**
        |--------------------------------------------------
        | OnSuccess
        |--------------------------------------------------
        */
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['cart_'] });
			notificationUtils.success('Item added to cart successfully');
		},

		/**
        |--------------------------------------------------
        | Is Error
        |--------------------------------------------------
        */
		onError: (error: any) => {
			notificationUtils.error(error);
		},
	});
};

/**
|--------------------------------------------------
| Creates and order
|--------------------------------------------------
*/
export const useCreateOrder = () => {
	const queryClient = useQueryClient();

	return useMutation<any, Error, { cartId: string }>({
		/**
        |--------------------------------------------------
        | Mutation function
        |--------------------------------------------------
        */
		mutationFn: async (payload) => {
			const response = axiosInstance.post('/orders', payload);
			return response;
		},

		/**
        |--------------------------------------------------
        | OnSuccess
        |--------------------------------------------------
        */
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['cart_'] });
			notificationUtils.success('Order created successfully');
		},

		/**
        |--------------------------------------------------
        | Is Error
        |--------------------------------------------------
        */
		onError: (error: any) => {
			notificationUtils.error(error);
		},
	});
};

/**
|--------------------------------------------------
| Gets the users orders
|--------------------------------------------------
*/
export const useGetOrders = (filters: { page?: number; limit: number }) => {
	return useInfiniteQuery<OrderResponse, Error, InfiniteData<OrderResponse>>({
		/**
		|--------------------------------------------------
		| Cache key
		|--------------------------------------------------
		*/
		queryKey: ['orders_', filters],

		/**
		|--------------------------------------------------
		| Initial page is always 1
		|--------------------------------------------------
		*/
		initialPageParam: 1,

		/**
		|--------------------------------------------------
		| Fetch function
		|--------------------------------------------------
		*/
		queryFn: async ({ pageParam }): Promise<OrderResponse> => {
			const response = await axiosInstance.get('/orders', {
				params: { ...filters, page: pageParam },
			});

			return response as any;
		},

		/**
		|--------------------------------------------------
		| Find next page
		|--------------------------------------------------
		*/
		getNextPageParam: (lastPage) => {
			const { page, limit, total } = lastPage;
			const maxPage = Math.ceil(total / limit);
			return page < maxPage ? page + 1 : undefined;
		},
	});
};

/**
|--------------------------------------------------
| Create product
|--------------------------------------------------
*/
export const useCreateProduct = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation<any, Error, CreateProduct>({
		/**
		|--------------------------------------------------
		| Mutation function
		|--------------------------------------------------
		*/
		mutationFn: async (payload) => {
			const response = await axiosInstance.post('/products', payload);
			return response.data;
		},

		/**
		|--------------------------------------------------
		| On success
		|--------------------------------------------------
		*/
		onSuccess: () => {
			router.push('/');
			queryClient.invalidateQueries({ queryKey: ['products_admin', 'products_'] });
			notificationUtils.success('Product created successfully');
		},

		/**
		|--------------------------------------------------
		| Error
		|--------------------------------------------------
		*/
		onError: (err: any) => {
			notificationUtils.error(err, 'Error creating product');
		},
	});
};

/**
|--------------------------------------------------
| Create product
|--------------------------------------------------
*/
export const useUpdateProduct = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation<any, Error, CreateProduct>({
		/**
		|--------------------------------------------------
		| Mutation function
		|--------------------------------------------------
		*/
		mutationFn: async (payload) => {
			const id = payload.id;
			delete payload.id;
			const response = await axiosInstance.put(`/products/${id}`, payload);
			return response.data;
		},

		/**
		|--------------------------------------------------
		| On success
		|--------------------------------------------------
		*/
		onSuccess: () => {
			router.push('/');
			queryClient.invalidateQueries({ queryKey: ['products_', 'products_admin'] });
			notificationUtils.success('Product updated successfully');
		},

		/**
		|--------------------------------------------------
		| Error
		|--------------------------------------------------
		*/
		onError: (err: any) => {
			notificationUtils.error(err, 'Error updating product');
		},
	});
};

/**
|--------------------------------------------------
| Create product
|--------------------------------------------------
*/
export const useDeleteProduct = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation<any, Error, CreateProduct>({
		/**
		|--------------------------------------------------
		| Mutation function
		|--------------------------------------------------
		*/
		mutationFn: async (payload) => {
			const id = payload.id;
			delete payload.id;
			const response = await axiosInstance.delete(`/products/${id}`);
			return response.data;
		},

		/**
		|--------------------------------------------------
		| On success
		|--------------------------------------------------
		*/
		onSuccess: () => {
			router.push('/');
			queryClient.invalidateQueries({ queryKey: ['products_', 'products_admin'] });
			notificationUtils.success('Product deleted successfully');
		},

		/**
		|--------------------------------------------------
		| Error
		|--------------------------------------------------
		*/
		onError: (err: any) => {
			notificationUtils.error(err, 'Error updating product');
		},
	});
};
