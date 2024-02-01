import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { TreeNode } from 'primeng/api';
import {DummyTask} from "@app/shared/models/dummy-task.model";

@Injectable({
	providedIn: 'root',
})
export class DummyService {

	constructor(private http: HttpClient) { }

	getTasks() {
		return this.http.get<any>('assets/dummy/data/tasks.json')
			.toPromise()
			.then(res => res.data as DummyTask[]);
	}
}
