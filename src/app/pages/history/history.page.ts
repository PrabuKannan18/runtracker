import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonItem, IonLabel } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common'; // Needed for the date pipe
import { FirebaseService } from 'src/app/services/firebase';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonButtons, 
    IonBackButton, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonLabel
  ],
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss']
})
export class HistoryPage implements OnInit {
  public runHistory: any[] = [];
  public isLoading = true;

  constructor(private firebaseService: FirebaseService) {}

  async ngOnInit() {
    // Get the current user from the FirebaseService
    const currentUser = this.firebaseService.user$.getValue();
    
    if (currentUser) {
      // Fetch the run history for the current user
      this.runHistory = await this.firebaseService.getRunHistory(currentUser.uid);
    }
    
    this.isLoading = false;
  }
}