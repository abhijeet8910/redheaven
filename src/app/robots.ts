import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = 'https://redheaven.in'; // Replace with your actual domain

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/private/', '/api/'], // Example of paths to hide from Google
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
