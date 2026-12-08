import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Credentials } from '../../services/auth.service';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';

@Component({
  imports: [ReactiveFormsModule, MatFormField, MatLabel, MatInput],
  selector: 'app-login-form',
  styleUrl: './login-form.component.scss',
  templateUrl: './login-form.component.html',
})
export class LoginFormComponent {
  public readonly formSubmitted = output<Credentials>();
  private readonly fb = inject(FormBuilder);
  private readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  private submit() {
    if (!this.form.valid) return;
    const values = this.form.getRawValue();
    this.formSubmitted.emit(values);
  }
}
