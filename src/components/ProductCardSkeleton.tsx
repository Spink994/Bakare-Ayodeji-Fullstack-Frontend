/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';

export default function ProductCardSkeleton() {
	return (
		<div className="w-full flex flex-col relative animate-pulse">
			{/**
            |--------------------------------------------------
            | Image wrapper
            |--------------------------------------------------
            */}
			<div className="relative w-full h-[280px] bg-gray-200 overflow-hidden flex items-center justify-center">
				{/**
                |--------------------------------------------------
                | Out of stock badge
                |--------------------------------------------------
                */}
				<div className="absolute top-0 left-0 h-[24px] w-[80px] bg-gray-400" />

				{/**
                |--------------------------------------------------
                |  Wishlist button placeholder
                |--------------------------------------------------
                */}
				<div className="absolute left-2 bottom-2 h-6 w-6 bg-gray-400 rounded-full" />
			</div>

			{/**
            |--------------------------------------------------
            | Product name and volume
            |--------------------------------------------------
            */}
			<div className="flex items-start gap-3 justify-between mt-3">
				<div className="flex-1 space-y-2">
					<div className="h-4 bg-gray-300 w-3/4 rounded" />
					<div className="h-3 bg-gray-200 w-1/3 rounded" />
				</div>

				{/**
                |--------------------------------------------------
                | Quantity changer placeholder
                |--------------------------------------------------
                */}
				<div className="w-[80px] h-8 bg-gray-200 rounded" />
			</div>

			{/**
            |--------------------------------------------------
            | Prices
            |--------------------------------------------------
            */}
			<div className="mt-3 flex flex-col gap-2">
				<div className="flex items-center gap-3">
					<div className="h-4 w-16 bg-gray-300 rounded" />
					<div className="h-4 w-16 bg-gray-400 rounded" />
				</div>
			</div>

			{/**
            |--------------------------------------------------
            | Action buttons
            |--------------------------------------------------
            */}
			<div className="flex flex-col gap-3 mt-3 pb-2">
				<div className="h-8 w-full bg-gray-300 rounded" />
				<div className="h-8 w-full bg-gray-400 rounded" />
				<div className="h-8 w-full bg-gray-200 rounded" />
			</div>
		</div>
	);
}
