/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import Image from 'next/image';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/

export default function HeroSection() {
	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="min-h-[370px] w-full">
			<Image
				width={2000}
				height={1000}
				alt="Banner"
				className="max-h-[480px] object-cover"
				src="https://thumbs.dreamstime.com/z/e-commerce-ecommerce-web-banner-blue-background-various-shopping-icons-online-shopping-concept-e-commerce-ecommerce-web-banner-246439248.jpg"
			/>
		</div>
	);
}
