import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseService } from 'src/app/services/firebase';
import { IonHeader, IonContent, IonIcon, IonButton, IonToolbar } from "@ionic/angular/standalone";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [ IonButton, IonIcon, IonContent]
})
export class LoginPage {
  constructor(private firebaseService: FirebaseService, private router: Router) {
    // Redirect if already logged in
    this.firebaseService.user$.subscribe(user => {
      if (user) {
        this.router.navigate(['/home']);
      }
    });
  }

  async signInWithGoogle() {
    await this.firebaseService.googleSignIn().then(()=>{
      this.router.navigate(['/home']);
    })
  }
}