import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class ApiService {
    constructor(private http: HttpClient) {}

    private server:string = environment.serverUrl;
    private tokenName:string = environment.tokenName;

    tokenHeader(){
      return {
        headers: {
          'Authorization': `Bearer ${sessionStorage.getItem(this.tokenName)}`
        }
      };
    }

    //public routes
    readAll(table: string){
      return this.http.get(`${this.server}/${table}`);
    }

    read(table: string, id: number){
      return this.http.get(`${this.server}/${table}/${id}`);
    }

    login(table: string, data: object){
      return this.http.post<{ token: string }>(`${this.server}/${table}/login`, data);
    }

    register(table: string, data: object){
      return this.http.post(`${this.server}/${table}/register`, data);
    }

    //private routes
    selectAll(table: string){
      return this.http.get(`${this.server}/${table}`, this.tokenHeader()); 
    }

    select(){}

    insert(table: string, data: any){
      return this.http.post(`${this.server}/${table}`, data, this.tokenHeader());
    }

    update(){}

    delete(){}

    deleteAll(){}

}
