import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
 selector:'app-dashboard',
 standalone:true,
 imports:[CommonModule,RouterModule,FormsModule,NgxPaginationModule],
 templateUrl:'./dashboard.component.html',
 styleUrls:['./dashboard.component.css']
})
export class DashboardComponent implements OnInit{

 projects:any[]=[];

 projectName="";
 description="";

 editMode=false;
 editId="";

 // pagination variable
 p:number = 1;

 constructor(private api:ApiService, private cd:ChangeDetectorRef){}

 ngOnInit(){
  this.loadProjects();
 }

 loadProjects(){

  this.api.getProjects().subscribe((res:any)=>{

   this.projects=res;

   this.cd.detectChanges();

  });

 }

 createProject(){

  const data={
   projectName:this.projectName,
   description:this.description
  };

  this.api.createProject(data).subscribe((res:any)=>{

   this.projects.unshift(res);

   this.projectName="";
   this.description="";

  });

 }

 editProject(project:any){

  this.projectName=project.projectName;
  this.description=project.description;

  this.editMode=true;
  this.editId=project._id;

 }

 updateProject(){

 const data={
  projectName:this.projectName,
  description:this.description
 };

 this.api.updateProject(this.editId,data).subscribe(()=>{

  this.projectName="";
  this.description="";
  this.editMode=false;

  this.loadProjects();

 });

}

deleteProject(id:any){

  if(!confirm("Delete this project?")) return;

  // remove instantly from UI
  this.projects = this.projects.filter(p => p._id !== id);

  // call API in background
  this.api.deleteProject(id).subscribe({
    error:()=>{
      alert("Delete failed. Reloading projects.");
      this.loadProjects();
    }
  });

}
 trackById(index:number,project:any){
  return project._id;
 }

 logout(){
  localStorage.removeItem("token");
  window.location.href="/";
}

}