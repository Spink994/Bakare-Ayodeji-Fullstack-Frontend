/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';

/**
 |--------------------------------------------------
 | Custom imports
 |--------------------------------------------------
 */
import ProductForm from './ProductForm';
import ProductCard from '@/components/ProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import { DialogTrigger, Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Product, useDeleteProduct, useGetProductsAdmin, useUpdateProduct } from '@/services/user.service';

export default function ProductsAdmin() {
	/**
    |--------------------------------------------------
    | Api calls
    |--------------------------------------------------
    */
	const { mutate, isPending } = useUpdateProduct();
	const { data, isLoading } = useGetProductsAdmin({ limit: 20 });
	const { mutate: deleteProduct, isPending: isDeleting } = useDeleteProduct();

	/**
    |--------------------------------------------------
    | States
    |--------------------------------------------------
    */
	const [showDialog, setShowDialog] = React.useState<boolean>(false);
	const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] px-[4%] mx-auto py-12">
			<h1 className="text-2xl text-center mx-auto font-semibold uppercase">Products</h1>

			{/**
            |--------------------------------------------------
            | Main content
            |--------------------------------------------------
            */}
			<div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 gap-y-12 mt-6">
				{/**
                |--------------------------------------------------
                | Products
                |--------------------------------------------------
                */}
				{!isLoading &&
					data?.pages?.flatMap((page) =>
						page.items.map((product) => (
							<React.Fragment>
								<Dialog open={showDialog} onOpenChange={(value) => setShowDialog(value)}>
									{/**
                                    |--------------------------------------------------
                                    | Trigger
                                    |--------------------------------------------------
                                    */}
									<DialogTrigger>
										<ProductCard
											isAdmin
											product={product}
											handler={(id) => {
												if (id === product.id) {
													setSelectedProduct(product);
													setShowDialog(true);
												}
											}}
										/>
									</DialogTrigger>

									{/**
                                    |--------------------------------------------------
                                    | Content
                                    |--------------------------------------------------
                                    */}
									<DialogContent className="rounded-none">
										<DialogTitle className="!hidden" />

										{/**
										|--------------------------------------------------
										| ...
										|--------------------------------------------------
										*/}
										<ProductForm
											data={selectedProduct}
											formHandler={(_data) => {
												console.log(_data);
												mutate({
													id: selectedProduct?.id,
													name: _data.product_name,
													imageUrl: _data.product_image_url,
													stock: Number(_data.product_stock),
													price: Number(_data.product_price),
													description: _data.product_description,
												});
											}}
											isPending={isPending || isDeleting}
											deleteHandler={() => deleteProduct({ id: selectedProduct?.id })}
										/>
									</DialogContent>
								</Dialog>
							</React.Fragment>
						))
					)}

				{/**
                |--------------------------------------------------
                | Loading state
                |--------------------------------------------------
                */}
				{isLoading &&
					[...Array(8)].map((_, index) => <ProductCardSkeleton key={`skeletoon-product-${index}`} />)}
			</div>
		</div>
	);
}
