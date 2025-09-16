'use client';
import { useGetOrders } from '@/services/user.service';
import dayjs from 'dayjs';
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

export default function OrdersPage() {
	/**
    |--------------------------------------------------
    | Api
    |--------------------------------------------------
    */
	const { data, isLoading } = useGetOrders({ limit: 20 });

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] px-[4%] mx-auto py-12">
			<h1 className="text-2xl font-semibold uppercase mr-auto mb-6">Orders</h1>

			{/**
            |--------------------------------------------------
            | Content
            |--------------------------------------------------
            */}
			<div className="border-t gap-3 items-center border-b border-[#BDBDBD] h-[65px] w-full grid grid-cols-5">
				<span className="col-span-2 font-medium text-[18px] uppercase">Order Id</span>
				<span className="col-span-1 font-medium text-[18px] uppercase md:block hidden">Total</span>
				<span className="col-span-1 font-medium text-[18px] uppercase md:block hidden">Date</span>
				<span className="col-span-1 font-medium text-[18px] uppercase md:block hidden">Status</span>
			</div>

			{/**
            |--------------------------------------------------
            | Order
            |--------------------------------------------------
            */}
			<div>
				{data?.pages
					?.flatMap((page) => page)?.[0]
					?.data?.map((order) => (
						<div className="gap-3 items-center border-b border-[#BDBDBD] h-[65px] w-full grid grid-cols-5">
							{/**
                            |--------------------------------------------------
                            | Order id
                            |--------------------------------------------------
                            */}
							<span className="col-span-2 font-medium">{order.id}</span>

							{/**
                            |--------------------------------------------------
                            | Total
                            |--------------------------------------------------
                            */}
							<span className="font-semibold">
								₦
								{order?.total?.toLocaleString(undefined, {
									maximumFractionDigits: 2,
									minimumFractionDigits: 2,
								})}
							</span>

							{/**
                            |--------------------------------------------------
                            | Order date
                            |--------------------------------------------------
                            */}
							<span className="font-medium">
								{dayjs(order?.createdAt).format('DD MMM, YYYY, HH:MMA')}
							</span>

							{/**
                            |--------------------------------------------------
                            | Status
                            |--------------------------------------------------
                            */}
							<span className="font-medium">{order.status}</span>
						</div>
					))}
			</div>
		</div>
	);
}
