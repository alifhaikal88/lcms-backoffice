import {User} from '@app/shared/models/user.model';
import {initUserRegistererState, UserRegisterer} from "@app/shared/models/user-registerer.model";


export interface StaffRegisterer extends UserRegisterer {

}

export const initStaffRegistererState: StaffRegisterer = {
    ...initUserRegistererState
};



