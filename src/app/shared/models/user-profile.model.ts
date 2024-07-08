export interface UserProfile {
    lang: string;
    colorScheme: string;
    menuMode: string;
    menuTheme: string;
    componentTheme: string;
    scale: number;
    defaultDashboard: string;
    defaultDashboardUri: string;
    maxLimit: number;
    timeout: number;
}

export const initUserProfile: UserProfile = {
    lang: "",
    colorScheme: "",
    menuMode: "",
    menuTheme: "",
    componentTheme: "",
    scale: 0,
    defaultDashboard: "",
    defaultDashboardUri: "",
    maxLimit: 0,
    timeout: 30
}
