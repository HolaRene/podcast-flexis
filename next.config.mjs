/** @type {import('next').NextConfig} */
const nextConfig = {

    typescript:{
        ignoreBuildErrors:true
    },

    images: {

        remotePatterns:[
            {
                protocol: 'https',
                hostname: 'images.pexels.com'
            },
            {
                protocol:'https',
                hostname: 'bright-kangaroo-454.convex.cloud'
            },
            {
                protocol:'https',
                hostname: 'img.clerk.com'
            }
            ]
}
};

export default nextConfig;
