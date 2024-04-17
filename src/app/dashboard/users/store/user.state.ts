import {initUserProfile, UserProfile} from "@app/shared/models/user-profile.model";

export interface UserState {
    myUserProfile: UserProfile;
}


export const initState: UserState = {
    myUserProfile: initUserProfile,
};
