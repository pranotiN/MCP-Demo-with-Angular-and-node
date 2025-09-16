import { Component } from '@angular/core';
import { WeatherService } from '../weather.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css'
})
export class WeatherComponent {

  weather: any; // This will now hold { city, date, weatherData }

  constructor(private weatherService: WeatherService) { }

  getWeather(query: string): void { // Changed parameter to 'query'
    this.weatherService.getWeather(query)
      .subscribe(data => {
        this.weather = data; // Data now contains { city, date, weatherData }
      });
  }

  getWeatherFromQuery(query: string): void {
    this.getWeather(query); // Just pass the full query to the main getWeather method
  }
}