/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import Link from 'next/link';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/

export default function NavbarFirstLayer() {
	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="w-full sticky top-0 px-[4%] z-50 bg-black h-[40px] flex items-center justify-between">
			<Link href="/" className="text-sm font-semibold underline text-white">
				Spinc Ecomm
			</Link>
			<span className="text-sm font-semibold text-white">Contact: 08123456789</span>
		</div>
	);
}
