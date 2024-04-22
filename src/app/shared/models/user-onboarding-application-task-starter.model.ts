import {Department} from "@app/shared/models/department.model";


export interface UserOnboardingApplicationTaskStarter {
    department: Department;
    name: string;
    email: string;
    description: string;
}


export const initUserOnboardingApplicationTaskStarter: UserOnboardingApplicationTaskStarter = {
    department: undefined, email: "", name: "",
    description: ""
};

