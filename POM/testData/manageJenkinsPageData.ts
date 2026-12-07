import { faker } from "@faker-js/faker";

export enum ManageJenkinsSettings {
    System = "System",
    Tools = "Tools",
    Plugins = "Plugins",
    Nodes = "Nodes",
    Clouds = "Clouds",
    Appearance = "Appearance",
    Security = "Security",
    Credentials = "Credentials",
    CredentialProviders = "Credential Providers",
    Users = "Users",
    SystemInformation = "System Information",
    Logs = "Logs",
    LoadStatistics = "Load Statistics",
    AboutJenkins = "About Jenkins",
    ManageOldData = "Manage Old Data",
    ReloadConfigurationFromDisk = "Reload Configuration from Disk",
    JenkinsCLI = "Jenkins CLI",
    ScriptConsole = "Script Console",
    PrepareForShutdown = "Prepare for Shutdown"
}

export const manageJenkinsPageData = {
    settings: [
        ManageJenkinsSettings.System,
        ManageJenkinsSettings.Tools,
        ManageJenkinsSettings.Plugins,
        ManageJenkinsSettings.Nodes,
        ManageJenkinsSettings.Clouds,
        ManageJenkinsSettings.Appearance,
        ManageJenkinsSettings.Security,
        ManageJenkinsSettings.Credentials,
        ManageJenkinsSettings.CredentialProviders,
        ManageJenkinsSettings.Users,
        ManageJenkinsSettings.SystemInformation,
        ManageJenkinsSettings.Logs,
        ManageJenkinsSettings.LoadStatistics,
        ManageJenkinsSettings.AboutJenkins,
        ManageJenkinsSettings.ManageOldData,
        // ManageJenkinsSettings.ReloadConfigurationFromDisk, //do not find is searching, under investigation
        ManageJenkinsSettings.JenkinsCLI,
        ManageJenkinsSettings.ScriptConsole,
        ManageJenkinsSettings.PrepareForShutdown
    ],
    noResultsMessage: "No results",
}
export function getRandomSettingWord(): ManageJenkinsSettings {
    return faker.helpers.enumValue(ManageJenkinsSettings);
};
