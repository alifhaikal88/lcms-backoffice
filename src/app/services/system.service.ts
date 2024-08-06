import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Configuration, ConfigurationResult} from '../shared/models/configuration.model';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {environment} from "@app/environments/environment";
import {SequenceGenerator, SequenceGeneratorResult} from "@app/shared/models/sequence-generator.model";
import {GrantedModule} from "@app/shared/models/granted-module.model";
import {Principal} from "@app/shared/models/principal.model";
import {Module, ModuleResult} from "@app/shared/models/module.model";
import {EmailNotificationQueue, EmailNotificationQueueResult} from "@app/shared/models/email-notification-queue.model";
import {
    ApplicationNotificationQueue,
    ApplicationNotificationQueueResult
} from "@app/shared/models/application-notification-queue.model";
import {
    ApplicationNotification,
    ApplicationNotificationResult
} from "@app/shared/models/application-notification.model";

@Injectable()
export class SystemService {

    private ENDPOINT_API: string = environment.endpoint + '/api/system';
    private readonly httpOptions: any;

    constructor(public http: HttpClient) {
    }

    // ===================================================================================================================
    // SEQUENCE GENERATOR
    // ===================================================================================================================

    findPagedSequenceGenerators(filter: string, limit: number, page: number): Observable<SequenceGeneratorResult> {
        const url = `${this.ENDPOINT_API}/sequence-generators?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<SequenceGeneratorResult>(url);
    }

    findSequenceGenerators(filter: string): Observable<SequenceGenerator[]> {
        const url = `${this.ENDPOINT_API}/sequence-generators`;
        return this.http.get<SequenceGenerator[]>(url);
    }

    findSequenceGeneratorByCode(code: string): Observable<SequenceGenerator> {
        const url = `${this.ENDPOINT_API}/sequence-generators/${code}`;
        return this.http.get<SequenceGenerator>(url);
    }

    saveSequenceGenerator(sequence: SequenceGenerator): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/sequence-generators`;
        return this.http.post<ApplicationSuccess>(url, sequence);
    }

    updateSequenceGenerator(sequence: SequenceGenerator): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/sequence-generators/${sequence.code}`;
        return this.http.put<ApplicationSuccess>(url, sequence);
    }

    removeSequenceGenerator(sequence: SequenceGenerator): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/sequence-generators/${sequence.code}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // ============================================================================================
    // CONFIGURATION
    // ============================================================================================

    findPagedConfigurations(filter: string, page: number): Observable<ConfigurationResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/configurations?filter=${filter}&page=${page}`);
        return this.http.get<ConfigurationResult>(url);
    }

    findConfigurations(filter: string): Observable<Configuration[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/configurations?filter=${filter}`);
        return this.http.get<Configuration[]>(url);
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

    // ===================================================================================================================
    // MODULE
    // ===================================================================================================================

    // loadAuthorizedModule(): Observable<NavigationNode[]> {
    //     return this.http.get<NavigationNode[]>(this.ENDPOINT_API + '/navigation-access-module/');
    // }

    findPagedModules(filter: string, page: number): Observable<ModuleResult> {
        const url = `${this.ENDPOINT_API}/modules?filter=${filter}&page=${page}`;
        return this.http.get<ModuleResult>(url);
    }

    findModules(filter: string): Observable<Module[]> {
        const url = `${this.ENDPOINT_API}/modules`;
        return this.http.get<Module[]>(url);
    }

    findModuleByCode(code: string): Observable<Module> {
        const url = `${this.ENDPOINT_API}/modules/${code}`;
        return this.http.get<Module>(url);
    }

    updateModule(module: Module): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/modules/${module.id}`;
        return this.http.put<ApplicationSuccess>(url, module);
    }

    findGrantedModules(principal: Principal): Observable<GrantedModule[]> {
        const url = `${this.ENDPOINT_API}/modules/granted-modules/${principal.id}`;
        return this.http.get<GrantedModule[]>(url);
    }

    updateGrantedModules(principal: Principal, grantedModules: GrantedModule[]): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/modules/granted-modules/${principal.id}`;
        return this.http.put<ApplicationSuccess>(url, JSON.stringify(grantedModules));
    }

    // ============================================================================================
    // EMAIL NOTIFICATION QUEUE
    // ============================================================================================

    findEmailNotificationQueueByUuid(uuid: string): Observable<EmailNotificationQueue> {
        const url = encodeURI(`${this.ENDPOINT_API}/email-notification-queues/${uuid}`);
        return this.http.get<EmailNotificationQueue>(url);
    }

    findPagedEmailNotificationQueues(filter: string, page: number): Observable<EmailNotificationQueueResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/email-notification-queues?filter=${filter}&page=${page}`);
        return this.http.get<EmailNotificationQueueResult>(url);
    }

    // ============================================================================================
    // APPLICATION NOTIFICATION QUEUE
    // ============================================================================================

    findApplicationNotificationQueueByUuid(uuid: string): Observable<ApplicationNotificationQueue> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notification-queues/${uuid}`);
        return this.http.get<ApplicationNotificationQueue>(url);
    }

    findPagedApplicationNotificationQueues(filter: string, page: number): Observable<ApplicationNotificationQueueResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notification-queues?filter=${filter}&page=${page}`);
        return this.http.get<ApplicationNotificationQueueResult>(url);
    }

    // ============================================================================================
    // APPLICATION NOTIFICATION
    // ============================================================================================

    findLatestApplicationNotifications(): Observable<ApplicationNotification[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notifications/latest`);
        return this.http.get<ApplicationNotification[]>(url);
    }

    findPagedApplicationNotifications(filter: string, page: number): Observable<ApplicationNotificationResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/application-notifications?filter=${filter}&page=${page}`);
        return this.http.get<ApplicationNotificationResult>(url);
    }
}
