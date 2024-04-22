import {Department} from "@app/shared/models/department.model";
import {User} from "@app/shared/models/user.model";


export interface UserTransferApplicationTaskStarter {
    user: User;
    fromDepartment: Department;
    toDepartment: Department;
}


export const initUserTransferApplicationTaskStarter: UserTransferApplicationTaskStarter = {
    fromDepartment: undefined, toDepartment: undefined, user: undefined
};

