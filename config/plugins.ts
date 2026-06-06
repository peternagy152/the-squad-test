import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
    upload: {
        config: {
            provider: 'strapi-provider-cloudflare-r2',
            providerOptions: {
                accessKeyId: env('CF_ACCESS_KEY_ID'),
                secretAccessKey: env('CF_ACCESS_SECRET'),
                endpoint: env('CF_ENDPOINT'),

                params: {
                    Bucket: env('CF_BUCKET'),
                },

                // Recommended
                cloudflarePublicAccessUrl: env('CF_PUBLIC_ACCESS_URL'),

                // optional
                pool: false,
            },

            actionOptions: {
                upload: {},
                uploadStream: {},
                delete: {},
            },
        },
    },
    'webp-converter': {
        enabled: true,
        config: {
            // mimeTypes that converts to WebP. Default is ['image/png', 'image/jpeg', 'image/jpg']
            mimeTypes: ['image/png', 'image/jpeg', 'image/jpg'],
            options: {
                // WebP options: https://sharp.pixelplumbing.com/api-output#webp
            },
        },
    },
    'protected-populate': {
        enabled: true,
    },

});


export default config;