import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { User } from '../interfaces/user';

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
    updateProfile(data: { name: string; email: string }){
      return this.http.post<{
        message: string;
        token: string;
        user: Pick<User, 'id' | 'name' | 'email' | 'role'>;
      }>(`${this.server}/users/change-profile`, data, this.tokenHeader());
    }

    changePassword(data: { oldPassword: string; newPassword: string; confirmPassword: string }){
      return this.http.post<{ message: string }>(`${this.server}/users/change-password`, data, this.tokenHeader());
    }

    deleteProfile(){
      return this.http.delete<{ message: string }>(`${this.server}/users/me`, this.tokenHeader());
    }

    selectAll(table: string){
      return this.http.get(`${this.server}/${table}`, this.tokenHeader()); 
    }

    select(){}

    insert(table: string, data: any){
      return this.http.post(`${this.server}/${table}`, data, this.tokenHeader());
    }

    update(table: string, id: number, data: object){
      return this.http.put(`${this.server}/${table}/${id}`, data, this.tokenHeader());
    }

    delete(table: string, id: number){
      return this.http.delete(`${this.server}/${table}/${id}`, this.tokenHeader());
    }

    deleteAll(){}

}
