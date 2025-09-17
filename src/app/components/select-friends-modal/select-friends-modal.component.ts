// src/app/components/select-friends-modal/select-friends-modal.component.ts

import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular/standalone';
import { IonHeader, IonButtons, IonToolbar, IonLabel, IonContent, IonList, IonItem, IonCheckbox, IonButton, IonTitle } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common';
import { FirebaseService } from 'src/app/services/firebase';

@Component({
  selector: 'app-select-friends-modal',
  standalone: true,
  imports: [CommonModule, IonTitle, IonButton, IonCheckbox, IonItem, IonList, IonContent, IonLabel, IonToolbar, IonButtons, IonHeader],
  templateUrl: './select-friends-modal.component.html',
  styleUrls: ['./select-friends-modal.component.scss']
})
export class SelectFriendsModalComponent implements OnInit {
  friends: any[] = [];
  selectedFriend: any = null;

  constructor(
    private modalController: ModalController,
    private firebaseService: FirebaseService
  ) {}

  async ngOnInit() {
    this.friends = await this.firebaseService.getUsers();
  }

  selectFriend(friend: any) {
    this.selectedFriend = friend;
  }

  startRunWithFriend() {
    this.modalController.dismiss({ friend: this.selectedFriend });
  }

  startSoloRun() {
    this.modalController.dismiss({ friend: null });
  }

  dismiss() {
    this.modalController.dismiss({ friend: null });
  }
}