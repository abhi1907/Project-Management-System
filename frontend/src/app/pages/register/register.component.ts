import { Component } from '@angular/core';
import { ApiService } from '../../services/api';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports:[FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  name="";
  email="";
  password="";

  constructor(private api:ApiService, private router:Router){}

  register(){

    const data = {
      name:this.name,
      email:this.email,
      password:this.password
    }

    this.api.register(data).subscribe((res:any)=>{

      alert("User registered successfully");

      this.router.navigate(['/']);

    })

  }

}