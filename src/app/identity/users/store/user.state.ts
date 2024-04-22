import {initUser, initUserResult, initUsers, User, UserResult} from '@app/shared/models/user.model';
import {initUserRegisterer, UserDetail} from "@app/shared/models/user-registerer.model";

export interface UserState {
    userResult: UserResult;
    user: User;
    userChoices: User[];
    userDetail: UserDetail;
}


export const initState: UserState = {
    user: initUser,
    userChoices: initUsers,
    userResult: initUserResult,
    userDetail: initUserRegisterer,
};
