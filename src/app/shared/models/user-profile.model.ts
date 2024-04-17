import {UserDetail} from "@app/shared/models/user-detail.model";

export interface UserProfile {
    colorScheme: string;
    menuMode: string;
    menuTheme: string;
    componentTheme: string;
    scale: number;
    defaultDashboard: string;
    defaultDashboardUri: string;
    maxLimit: number;
}

export const initUserProfile: UserProfile = {
    colorScheme: "",
    menuMode: "",
    menuTheme: "",
    componentTheme: "",
    scale: 0,
    defaultDashboard: "",
    defaultDashboardUri: "",
    maxLimit: 0
}
