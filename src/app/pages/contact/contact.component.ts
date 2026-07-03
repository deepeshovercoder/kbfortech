import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {

  private sheetDbUrl = 'https://sheetdb.io/api/v1/1fxvticp5b3vs';

  contactForm: FormGroup;
  isSubmitting = false;
  submitted = false;

  industrySectors = [
    'Banking & Finance',
    'Healthcare & Life Sciences',
    'E-commerce & Retail',
    'Technology & SaaS',
    'Public Sector & Legal',
    'Other Enterprises',
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[6-9]\d{9}$/)
        ]
      ],
      industry: ['', Validators.required],
      brief: [
        '',
        [
          Validators.required,
          Validators.minLength(0),
          Validators.maxLength(500),
        ],
      ],
    });
  }

  isInvalid(field: string): boolean {
    const ctrl = this.contactForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const payload = {
      data: [
        {
          "Timestamp": new Date().toLocaleString(),
          "Full Name": this.contactForm.value.name,
          "Phone": this.contactForm.value.phone,
          "Email": this.contactForm.value.email,
          "Industry Sector": this.contactForm.value.industry,
          "Description": this.contactForm.value.brief
        }
      ]
    };

    this.http.post(this.sheetDbUrl, payload).subscribe({
      next: (res) => {
        console.log('Submitted Successfully', res);

        this.isSubmitting = false;
        this.submitted = true;
        this.contactForm.reset();
      },

      error: (err) => {
        console.error(err);

        this.isSubmitting = false;
        alert('Something went wrong. Please try again.');
      },
    });
  }
}
