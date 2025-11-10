/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {

remotePatterns:[
    {
        protocol: 'https',
        hostname: 'images.pexels.com'
    },
    {
        protocol:'https',
        hostname: 'bright-kangaroo-454.convex.cloud'
    }
    ]
}
};

export default nextConfig;
