import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
 selector:'app-project-details',
 standalone:true,
 imports:[CommonModule,FormsModule,RouterModule],
 templateUrl:'./project-details.component.html',
 styleUrls:['./project-details.component.css']
})
export class ProjectDetailsComponent implements OnInit{

 tasks:any[]=[];

 title="";
 description="";
 status="todo";
 priority="medium";
 dueDate="";

 editMode=false;
 editId="";

 projectId="";

 constructor(
  private api:ApiService,
  private route:ActivatedRoute,
  private router:Router,
  private cd:ChangeDetectorRef
 ){}

 ngOnInit(){

  this.projectId=this.route.snapshot.paramMap.get('id') || "";

  this.loadTasks();

 }

 loadTasks(){

  this.api.getTasks(this.projectId).subscribe((res:any)=>{

   this.tasks=res;

   this.cd.detectChanges();

  });

 }

 addTask(){

  const data={
   title:this.title,
   description:this.description,
   status:this.status,
   priority:this.priority,
   dueDate:this.dueDate,
   projectId:this.projectId
  };

  this.api.createTask(data).subscribe((res:any)=>{

   this.tasks.unshift(res);

   this.clearForm();

  });

 }

 editTask(task:any){

  this.title=task.title;
  this.description=task.description;
  this.status=task.status;
  this.priority=task.priority;
  this.dueDate=task.dueDate;

  this.editMode=true;
  this.editId=task._id;

 }

 updateTask(){

 const data={
  title:this.title,
  description:this.description,
  status:this.status,
  priority:this.priority,
  dueDate:this.dueDate
 };

 this.api.updateTask(this.editId,data).subscribe(()=>{

  this.editMode=false;

  this.clearForm();

  this.loadTasks();

 });

}

deleteTask(id:any){

  if(!confirm("Delete this task?")) return;

  // remove instantly from UI
  this.tasks = this.tasks.filter(t => t._id !== id);

  // call API in background
  this.api.deleteTask(id).subscribe({
    error:()=>{
      alert("Delete failed. Reloading tasks.");
      this.loadTasks();
    }
  });

}
 clearForm(){

  this.title="";
  this.description="";
  this.status="todo";
  this.priority="medium";
  this.dueDate="";

 }

 logout(){
  localStorage.removeItem("token");
  window.location.href="/";
}

goDashboard(){
  this.router.navigate(['/dashboard']);
}

 trackById(index:number,task:any){
  return task._id;
 }

}