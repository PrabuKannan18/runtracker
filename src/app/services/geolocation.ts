import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {
  private watchId: number | null = null;
  private previousPosition: GeolocationPosition | null = null;
  private totalDistanceMeters = 0;

  // RxJS subjects for broadcasting updates
  public currentPosition$ = new BehaviorSubject<GeolocationPosition | null>(null);
  public totalDistance$ = new BehaviorSubject<number>(0);

  constructor() {}

  /**
   * Starts tracking the user's position using the browser's Geolocation API.
   */
  startTracking() {
    if ('geolocation' in navigator) {
      // Clear any existing tracking to avoid multiple sessions
      if (this.watchId) {
        this.stopTracking();
      }

      this.watchId = navigator.geolocation.watchPosition(
        (position) => {
          this.currentPosition$.next(position);
          this.calculateDistance(position);
        },
        (error) => {
          console.error('Geolocation error:', error);
          // Handle specific errors like permission denied (error.code === 1)
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      );
    } else {
      console.error('Geolocation is not supported by your browser.');
    }
  }

  /**
   * Stops the ongoing geolocation tracking session.
   */
  stopTracking() {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
      this.previousPosition = null;
      this.totalDistanceMeters = 0;
      this.totalDistance$.next(0);
    }
  }

  /**
   * Calculates the distance traveled between the previous and current coordinates.
   * @param currentPosition The latest GeolocationPosition.
   */
  private calculateDistance(currentPosition: GeolocationPosition) {
    if (this.previousPosition) {
      const distance = this.getDistanceInMeters(
        this.previousPosition.coords.latitude,
        this.previousPosition.coords.longitude,
        currentPosition.coords.latitude,
        currentPosition.coords.longitude
      );
      this.totalDistanceMeters += distance;
      this.totalDistance$.next(this.totalDistanceMeters);
    }
    this.previousPosition = currentPosition;
  }

  /**
   * Calculates the distance between two geographical points using the Haversine formula.
   * @param lat1 Latitude of the first point.
   * @param lon1 Longitude of the first point.
   * @param lat2 Latitude of the second point.
   * @param lon2 Longitude of the second point.
   * @returns The distance in meters.
   */
  private getDistanceInMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const toRadians = (deg: number) => deg * (Math.PI / 180);
    const R = 6371e3; // Earth's radius in meters
    const φ1 = toRadians(lat1);
    const φ2 = toRadians(lat2);
    const Δφ = toRadians(lat2 - lat1);
    const Δλ = toRadians(lon2 - lon1);

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }
}