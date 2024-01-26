import {initUserRegisterer, UserRegisterer} from "@app/shared/models/user-registerer.model";


export interface StaffRegisterer extends UserRegisterer {

}

export const initStaffRegisterer: StaffRegisterer = {
    ...initUserRegisterer
};



