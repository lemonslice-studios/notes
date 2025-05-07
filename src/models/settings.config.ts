export interface SettingsConfig {
    remoteServer: string;
    username: string;
    password: string;
}

export interface SettingsData {
    webdav: SettingsConfig;
}
