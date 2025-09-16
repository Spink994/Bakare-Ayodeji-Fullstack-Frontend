import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'thumbs.dreamstime.com',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'pics.clipartpng.com',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'www.artofbrilliance.co.uk',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'media.istockphoto.com',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'i.pinimg.com',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'media.istockphoto.com',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: '**',
				port: '',
				pathname: '/**',
			},
		],
	},
};

export default nextConfig;
