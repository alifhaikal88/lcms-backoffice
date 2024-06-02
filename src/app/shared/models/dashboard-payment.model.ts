import {PaymentType} from "@app/shared/models/payment-type.enum";
import {PaymentStatus} from "@app/shared/models/payment-status.enum";

export interface DashboardPayment {
    uuid: string;
    taskId: string;
    paymentNo: string;
    description: string;
    paymentType: PaymentType;
    paymentStatus: PaymentStatus;
}

export const initDashboardPayment: DashboardPayment = {
    description: "", taskId: "", uuid: "", paymentNo: "", paymentStatus: undefined, paymentType: undefined
};

export const initDashboardPayments: DashboardPayment[] = [];
