import helmet, { HelmetOptions } from "helmet";

export const getHelmetConfig = () => {
    const isDevelopment = process.env.NODE_ENV === "development";

    if (isDevelopment) {
        const devConfig: HelmetOptions = {
            contentSecurityPolicy: false,
            hidePoweredBy: true,
            noSniff: true,
            hsts: false,
        };

        return helmet(devConfig);
    }

    const prodConfig: HelmetOptions = {
        contentSecurityPolicy: false,
        hidePoweredBy: true,
        noSniff: true,
        hsts: {
            maxAge: 31536000,
            includeSubDomains: true,
            preload: true,
        },
        frameguard: { action: "deny" },
        referrerPolicy: { policy: "no-referrer" },
    };

    return helmet(prodConfig);
};
