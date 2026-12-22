declare namespace NodeJS {
    interface ProcessEnv {
        NODE_ENV?: "test" | "development" | "production";
        SNAPSHOT_TESTING?: boolean;
    }
}
