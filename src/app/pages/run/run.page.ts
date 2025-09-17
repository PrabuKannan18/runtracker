import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RunService } from '../../services/run.service';
import { Subscription, interval, combineLatest } from 'rxjs';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';
import { GeolocationService } from 'src/app/services/geolocation';
import { FirebaseService } from 'src/app/services/firebase';
import { NumberToTimePipe } from 'src/app/pipes/number-to-time-pipe';

@Component({
  selector: 'app-run',
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, NumberToTimePipe],
  templateUrl: './run.page.html',
  styleUrls: ['./run.page.scss']
})
export class RunPage implements OnInit, OnDestroy {
  public friendId: string | null = null;
  public totalDistanceKm = 0;
  public totalTimeSeconds = 0;
  public isSoloRun = false;

  private targetDistance = 5; // <--- ADD THIS LINE: Sets the target distance for competitive runs
  private distanceSubscription: Subscription | null = null;
  private timerSubscription: Subscription | null = null;
  private runSubscription: Subscription | null = null;
  private runStartTime: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private geolocationService: GeolocationService,
    private firebaseService: FirebaseService,
    private runService: RunService
  ) {}

  async ngOnInit() {
    this.friendId = this.route.snapshot.paramMap.get('friendId');
    this.isSoloRun = this.friendId === 'solo';

    this.startRun();
  }

  ngOnDestroy() {
    this.stopRun();
    this.distanceSubscription?.unsubscribe();
    this.timerSubscription?.unsubscribe();
    this.runSubscription?.unsubscribe();
  }

  startRun() {
    this.runStartTime = Date.now();
    this.geolocationService.startTracking();

    // Subscribe to both distance and time updates
    this.distanceSubscription = combineLatest([
      this.geolocationService.totalDistance$,
      interval(1000)
    ]).subscribe(([distanceMeters, tick]) => {
      this.totalDistanceKm = Math.round((distanceMeters / 1000) * 100) / 100;
      this.totalTimeSeconds = Math.floor((Date.now() - this.runStartTime) / 1000);

      // UNCOMMENTED: Check if this is a competitive run
      if (!this.isSoloRun) {
        // Here, you would update the real-time run data in Firebase
        // (This is still a placeholder, as the RunService isn't fully implemented for this yet)
      }

      // UNCOMMENTED: Check for completion
      if (!this.isSoloRun && this.totalDistanceKm >= this.targetDistance) {
        this.endRunAutomatically();
      }
    });
  }

async stopRun() {
  this.geolocationService.stopTracking();
  const userId = this.firebaseService.user$.getValue()?.uid;
    const user = this.firebaseService.user$.getValue();


  if (userId) {
    await this.firebaseService.addRunRecord({
      userId: userId,
      userName: user?.displayName || user?.email, // 👈 save name/email
      friendId: this.isSoloRun ? null : this.friendId,
      time: this.totalTimeSeconds,
      distance: this.totalDistanceKm
    });

    console.log('Run data saved to Firebase.');

    // 🔥 refresh user history (fire and forget)
    this.firebaseService.getRunHistory(userId).then(history => {
      this.firebaseService.runs$.next(history.slice(-5).reverse());
    });
  }

  this.router.navigate(['/home']);
}

  endRunAutomatically() {
    this.stopRun();
  }
}