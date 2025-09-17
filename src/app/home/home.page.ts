import { Component } from '@angular/core';
import { ModalController, IonList, IonListHeader, IonLabel, IonItem } from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonIcon, IonTitle, IonContent, IonButton, IonButtons } from "@ionic/angular/standalone";
import { SelectFriendsModalComponent } from '../components/select-friends-modal/select-friends-modal.component';
import { FirebaseService } from '../services/firebase';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonItem,RouterLink, IonLabel,CommonModule, IonListHeader, IonList, IonButtons, IonButton, IonContent, IonTitle, IonHeader, IonToolbar, IonIcon],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  recentRuns: any[] = [];

  constructor(
    private modalController: ModalController,
    private firebaseService: FirebaseService,
    private router: Router
  ) {}

ngOnInit() {
  // Subscribe to runs stream
  this.firebaseService.runs$.subscribe(runs => {
    this.recentRuns = runs;
    console.log('Recent runs updated:', this.recentRuns);
  });

  // Subscribe to user$ and load history once we have a user
  this.firebaseService.user$.subscribe(user => {
    if (user?.uid) {
      this.firebaseService.getRunHistory(user.uid).then(history => {
        this.firebaseService.runs$.next(history.slice(-5).reverse());
      });
    }
  });
}



  async startRunning() {
    const modal = await this.modalController.create({
      component: SelectFriendsModalComponent,
    });
    
    await modal.present();
    const { data } = await modal.onDidDismiss();

    if (data && 'friend' in data) {
      const friendId = data.friend ? data.friend.uid : 'solo';
      this.router.navigate(['/run', friendId]);
    }
  }

  async signOut() {
    await this.firebaseService.signOut();
  }
}