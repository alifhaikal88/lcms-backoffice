import {MetaObject} from '@app/shared/models/meta-object.model';
import {StateCode} from '@app/shared/models/state-code.model';
import {VendorType} from '@app/shared/models/vendor-type.enum';
import {VendorStatus} from "@app/shared/models/vendor-status.enum";

export interface Vendor extends MetaObject {
    vendorNo: string;
    ssmNo: string;
    name: string;
    address1: string;
    address2: string;
    address3: string;
    postcode: string;
    stateCode: StateCode;
    email: string;
    phone: string;
    picName: string;
    picPhone: string;
    picEmail: string;
    remarks: string;
    vendorType: VendorType;
    vendorStatus: VendorStatus;
}

export interface VendorResult {
    data: Vendor[];
    totalSize: number;
    page: number;
}

export const initVendorState: Vendor = {
    id: null,
    vendorNo: "",
    ssmNo: "",
    name: "",
    address1: "",
    address2: "",
    address3: "",
    postcode: "",
    stateCode: "",
    email: "",
    phone: "",
    picName: "",
    picPhone: "",
    picEmail: "",
    remarks: "",
    vendorType: VendorType.SDN_BHD,
    vendorStatus: VendorStatus.NEW,
};

export const initVendorsState: Vendor[] = [];

export const initVendorResultState: VendorResult = {
    data: [], totalSize: 0, page: 0
};
