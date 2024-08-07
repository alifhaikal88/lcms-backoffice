// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `angular-cli.json`.

export const environment = {
    production: false,
    lang: 'en',
    currency: 'RM',
    // endpoint: 'http://159.223.47.172:8080/lcms-platform',
    endpoint: 'http://127.0.0.1:8083/lcms-platform',
    session: {
        idleTimeout: 10, // m
        // inutes
        tokenTimeout: 15 // minutes
    },
};
