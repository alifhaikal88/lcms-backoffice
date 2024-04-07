import {UserProfile} from "@app/shared/models/user-profile.model";

export interface AuthenticatedUser {
    email: string;
    realName: string;
    username: string;
    profile: UserProfile;
}
