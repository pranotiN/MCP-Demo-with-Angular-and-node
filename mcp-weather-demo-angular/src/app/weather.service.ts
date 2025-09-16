import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private backendApiUrl = 'http://localhost:8080/api/weather';

  constructor(private http: HttpClient) { }

  getWeather(query: string): Observable<any> {
    return this.http.get<any>(`${this.backendApiUrl}?query=${query}`);
  }
}
