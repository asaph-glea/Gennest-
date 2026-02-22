import * as Sentry from "@sentry/nextjs";

Sentry.init({
    dsn: "https://3e927410663ec5b15288b256feeb666a@o4509490662342656.ingest.us.sentry.io/4510929233772544",

    enableLogs: true,
    integrations: [
        Sentry.consoleLoggingIntegration({ levels: ["log", "warn", "error"] }),
    ],
});
