export interface SettingsConfig {
    remoteServer: string;
    username: string;
    password: string;
}

export interface SettingsData {
    syncWithRemote: boolean;
    webdav: SettingsConfig;
}
