import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Configuration, ConfigurationResult} from '../shared/models/configuration.model';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {EmailQueueResult} from '../shared/models/email-queue.model';
import {DeviceAuthenticationLogResult} from "../shared/models/device-authentication-log.model";
import {Rack, RackResult} from "../shared/models/rack.model";
import {Device, DeviceResult} from "../shared/models/device.model";
import {environment} from "@app/environments/environment";

@Injectable()
export class SystemService {

    private ENDPOINT_API: string = environment.endpoint + '/api/system';
    private readonly httpOptions: any;

    constructor(public http: HttpClient) {
    }

    // ============================================================================================
    // DEVICE
    // ============================================================================================

    findPagedDevices(filter: string, page: number): Observable<DeviceResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/devices?filter=${filter}&page=${page}`);
        return this.http.get<DeviceResult>(url);
    }

    searchPagedDevices(deviceNo: string, deviceId: string, page: number): Observable<DeviceResult> {
        let url = `${this.ENDPOINT_API}/devices/search?`;
        url += `deviceNo=${deviceNo}`;
        url += `&deviceId=${deviceId}`;
        url += `&page=${page}`;
        return this.http.post<DeviceResult>(url, null);
    }

    findDeviceById(id: number): Observable<Device> {
        const url = `${this.ENDPOINT_API}/devices/${id}`;
        return this.http.get<Device>(url);
    }

    saveDevice(device: Device): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/devices`;
        return this.http.post<ApplicationSuccess>(url, device);
    }

    updateDevice(device: Device): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/devices/${device.id}`;
        return this.http.put<ApplicationSuccess>(url, device);
    }

    removeDevice(device: Device): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/devices/${device.id}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business

    registerDevice(device: Device): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/devices/register`;
        return this.http.post<ApplicationSuccess>(url, device);
    }


    // ============================================================================================
    // DEVICE AUTHENTICATION LOG
    // ============================================================================================

    findPagedDeviceAuthenticationLogs(filter: string, page: number): Observable<DeviceAuthenticationLogResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/device-authentication-logs?filter=${filter}&page=${page}`);
        return this.http.get<DeviceAuthenticationLogResult>(url);
    }

    searchPagedDeviceAuthenticationLogs(deviceNo: string, deviceId: string, username: string, page: number): Observable<DeviceAuthenticationLogResult> {
        let url = `${this.ENDPOINT_API}/device-authentication-logs/search?`;
        url += `deviceNo=${deviceNo}`;
        url += `&deviceId=${deviceId}`;
        url += `&username=${username}`;
        url += `&page=${page}`;
        return this.http.post<DeviceAuthenticationLogResult>(url, null);
    }

    // ============================================================================================
    // CONFIGURATION
    // ============================================================================================

    findPagedConfigurations(filter: string, page: number): Observable<ConfigurationResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/configurations?filter=${filter}&page=${page}`);
        return this.http.get<ConfigurationResult>(url);
    }

    findConfigurationByKey(key: string): Observable<Configuration> {
        const url = `${this.ENDPOINT_API}/configurations/${key}`;
        return this.http.get<Configuration>(url);
    }

    saveConfiguration(configuration: Configuration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/configurations`;
        return this.http.post<ApplicationSuccess>(url, configuration);
    }

    updateConfiguration(configuration: Configuration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/configurations/${configuration.key}`;
        return this.http.put<ApplicationSuccess>(url, configuration);
    }

    removeConfiguration(configuration: Configuration): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/configurations/${configuration.key}`;
        return this.http.delete<ApplicationSuccess>(url);
    }


    // ============================================================================================
    // EMAIL QUEUE
    // ============================================================================================

    findPagedEmailQueues(filter: string, page: number): Observable<EmailQueueResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/email-queues?filter=${filter}&page=${page}`);
        return this.http.get<EmailQueueResult>(url);
    }

}
