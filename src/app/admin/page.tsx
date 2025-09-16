'use client';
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
import { cn } from '@/lib/utils';
import ProductsAdmin from './_components/Products';
import ProductForm from './_components/ProductForm';
import notificationUtils from '@/utils/notification.utils';
import { useCreateProduct } from '@/services/user.service';

export default function AdminPage() {
	/**
    |--------------------------------------------------
    | Api
    |--------------------------------------------------
    */
	const { mutate, isPending } = useCreateProduct();

	/**
	|--------------------------------------------------
	| States
	|--------------------------------------------------
	*/
	const [activeTab, setActiveTab] = React.useState<'Products' | 'Create Product'>('Products');

	/**
    |--------------------------------------------------
    | Handle submit
    |--------------------------------------------------
    */
	const handleSubmit = (formData: any) => {
		/**
        |--------------------------------------------------
        | Product name
        |--------------------------------------------------
        */
		if (formData.product_name.length < 3) {
			notificationUtils.error(undefined, 'Invalid product name');
			return;
		}

		/**
        |--------------------------------------------------
        | Description
        |--------------------------------------------------
        */
		if (formData.product_description.length < 10) {
			notificationUtils.error(undefined, 'Invalid product description, nothing less than 10 characters');
			return;
		}

		/**
        |--------------------------------------------------
        | Description
        |--------------------------------------------------
        */
		if (formData.product_image_url.length < 5) {
			notificationUtils.error(undefined, 'Invalid product image url');
			return;
		}

		/**
        |--------------------------------------------------
        | Price
        |--------------------------------------------------
        */
		if (isNaN(Number(formData.product_price))) {
			notificationUtils.error(undefined, 'Invalid price value');
			return;
		}

		/**
        |--------------------------------------------------
        | Stock
        |--------------------------------------------------
        */
		if (isNaN(Number(formData.product_stock))) {
			notificationUtils.error(undefined, 'Invalid stock');
			return;
		}

		/**
        |--------------------------------------------------
        | ..
        |--------------------------------------------------
        */
		mutate({
			name: formData.product_name,
			imageUrl: formData.product_image_url,
			price: Number(formData.product_price),
			stock: Number(formData.product_stock),
			description: formData.product_description,
		});
	};

	const _VIEW = {
		Products: <ProductsAdmin />,
		'Create Product': <ProductForm isPending={isPending} formHandler={handleSubmit} />,
	};

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="pt-6 w-full max-w-[1440px] mx-auto px-[4%]">
			<div className="flex gap-4 bg-[#F7F7F7] w-max p-1">
				{['Products', 'Create Product'].map((prod) => (
					<button
						key={prod}
						onClick={() => setActiveTab(prod as any)}
						className={cn('text-sm font-medium p-3', activeTab === prod && 'bg-white')}
					>
						{prod}
					</button>
				))}
			</div>

			{/**
			|--------------------------------------------------
			| View
			|--------------------------------------------------
			*/}
			{_VIEW[activeTab]}
		</div>
	);
}
