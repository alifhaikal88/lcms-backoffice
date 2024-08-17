import { MetaObject } from '@app/shared/models/meta-object.model';

export interface RemoteEntry {
    id: string;
    name: string;
    entryType: string;
    fullPath: string;
    folderPath: string;
    parentId: string;
    creator: string;
    creationTime: string;
    lastModifiedTime: string;
    isContainer: boolean;
    isLeaf: boolean;
    templateName: string;
    templateId: number;
    volumeName: string;
    rowNumber: number;
    folder:boolean;
}

export interface RemoteEntryResult {
    data: RemoteEntry[];
    totalSize: number;
    page: number;
}

export const initRemoteEntry: RemoteEntry = {
    folder: false,
    id: null,
    name: '',
    entryType: '',
    fullPath: '',
    folderPath: '',
    parentId: null,
    creator: '',
    creationTime: '',
    lastModifiedTime: '',
    isContainer: false,
    isLeaf: false,
    templateName: '',
    templateId: 0,
    volumeName: '',
    rowNumber: 0
};

export const initRemoteEntries: RemoteEntry[] = [];

export const initRemoteEntryResult: RemoteEntryResult = {
    data: [],
    totalSize: 0,
    page: 0,
};
