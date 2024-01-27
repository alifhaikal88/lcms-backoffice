import {
    initUserResult,
    initUser,
    User,
    UserResult
} from '@app/shared/models/user.model';
import {initUserRegisterer, UserRegisterer} from "@app/shared/models/user-registerer.model";

export interface UserState {
    userResult: UserResult;
    user: User;
    users: User[];
    userForm: UserRegisterer;
}


export const initState: UserState = {
    user: initUser,
    users: [],
    userResult: initUserResult,
    userForm: initUserRegisterer,
};
