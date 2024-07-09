export class PagingConfig {
    page = 1;
    limit = 30;

    constructor(page: number = 1, limit: number = 30) {
        this.page = page;
        this.limit = limit;
    }
}
