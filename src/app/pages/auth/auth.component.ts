import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface Usuario{
  name: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent implements OnInit{

  form!: FormGroup;
  isLoginMode: boolean = true;

  constructor(
    private fb: FormBuilder,
    private router: Router){}

  ngOnInit(): void {
    this.setupForm();
  }

  setupForm(): void{
    this.form = this.fb.group({
      name:[''],
      email:['', [Validators.required, Validators.email]],
      password:['', [Validators.required, Validators.minLength(6)]]
    })
  }

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
  }

  getUsuarios(): Usuario[]{
    const dados = localStorage.getItem('usuarios');
    return dados ? JSON.parse(dados) : [];

  }

  salvarusuarios(Lista: Usuario[]): void{
    localStorage.setItem('usuarios', JSON.stringify(Lista));
  }

  onSubmit(): void{

    if(this.form.invalid){
      console.log('Form inválido!', this.form.errors)
      return;
    }
    console.log('Form submit enviado.');

    const {name, email, password} = this.form.value;
    const usuarios = this.getUsuarios();

    if(this.isLoginMode){
      const usuario = usuarios.find(u => u.email === email && u.password === password);
      if(usuario){
        console.log('Login bem sucedido!', usuario);
        localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
        this.router.navigate(['/home'])
      }else{
        alert('Email ou senha inválidos!');
      }
    }else{
      const usuarioJaExiste = usuarios.some(u => u.email === email);
      if(usuarioJaExiste){
        alert('Email já cadastrado!');
        return;
      }

      const novoUsuario: Usuario = {name, email, password};
      usuarios.push(novoUsuario);
      this.salvarusuarios(usuarios);
      alert('Cadastro criado com sucesso!');
      this.toggleMode();
      this.form.reset();

    }




  }




}
