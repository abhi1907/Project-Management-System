import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl = "http://localhost:5000/api";

  constructor(private http: HttpClient) { }

  getHeaders() {

    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

  }

  login(data: any) {
    return this.http.post(`${this.baseUrl}/auth/login`, data)
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/auth/register`, data)
  }

  getProjects(){
 return this.http.get(`${this.baseUrl}/projects`,this.getHeaders());
}

  getProjectById(id: any) {
    return this.http.get(`${this.baseUrl}/projects/${id}`, this.getHeaders())
  }

  createProject(data: any) {
    return this.http.post(`${this.baseUrl}/projects`, data, this.getHeaders())
  }

  updateProject(id: any, data: any) {
    return this.http.put(`${this.baseUrl}/projects/${id}`, data, this.getHeaders())
  }

  deleteProject(id: any) {
    return this.http.delete(`${this.baseUrl}/projects/${id}`, this.getHeaders())
  }

  //TASKS

  getTasks(projectId: any) {
    return this.http.get(`${this.baseUrl}/tasks/${projectId}`, this.getHeaders())
  }

  createTask(data: any) {
    return this.http.post(`${this.baseUrl}/tasks`, data, this.getHeaders())
  }

  updateTask(id: any, data: any) {
    return this.http.put(`${this.baseUrl}/tasks/${id}`, data, this.getHeaders())
  }

  deleteTask(id: any) {
    return this.http.delete(`${this.baseUrl}/tasks/${id}`, this.getHeaders())
  }

}