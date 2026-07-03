import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private api =
    'https://sheetdb.io/api/v1/1fxvticp5b3vs';

  constructor(private http: HttpClient) {}

  submit(formData: any): Observable<any> {
    return this.http.post(this.api, formData);
  }

}
