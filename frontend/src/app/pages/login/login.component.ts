import { Component } from '@angular/core';
import { ApiService } from '../../services/api';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
 selector:'app-login',
 standalone:true,
 imports:[FormsModule,CommonModule],
 templateUrl:'./login.component.html'
})
export class LoginComponent{

 email="";
 password="";
 name="";

 isRegister=false;

 constructor(private api:ApiService, private router:Router){}

 toggleRegister(){
  this.isRegister=!this.isRegister;
 }

login(){

const data={
 email:this.email,
 password:this.password
};

this.api.login(data).subscribe({

 next:(res:any)=>{

  localStorage.setItem("token",res.token);

  this.router.navigate(['/dashboard']);

 },

 error:(err)=>{

  alert(err.error.message || "Invalid email or password");

 }

});

}

 register(){

  const data={
   name:this.name,
   email:this.email,
   password:this.password
  }

  this.api.register(data).subscribe(()=>{

   alert("Registration successful. Please login.");

   this.isRegister=false;

  })

 }

}