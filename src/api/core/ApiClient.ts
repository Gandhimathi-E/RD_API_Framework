import { APIRequestContext } from '@playwright/test';
export class APiClient{
    protected request:APIRequestContext;
    protected baseURL:string;
    constructor(request:APIRequestContext,baseURL:string){
        this.request = request;
        this.baseURL = baseURL;
    }
    async get(endpoint:string,headers?:Record<string,string>){
        return this.request.get(`${this.baseURL}${endpoint}`,{
            headers
        });
    }
    async post(endpoint:string,data?:Record<string,string>){
        return this.request.post(`${this.baseURL}${endpoint}`, {
            data
        });
    }
}