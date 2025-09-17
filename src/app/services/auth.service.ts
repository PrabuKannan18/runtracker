// import { Injectable } from '@angular/core';
// import { Auth, signInWithPopup, GoogleAuthProvider, User } from '@angular/fire/auth';
// import { Firestore, doc, setDoc, collection, addDoc } from '@angular/fire/firestore';
// import { Router } from '@angular/router';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   constructor(
//     private auth: Auth,
//     private firestore: Firestore,
//     private router: Router
//   ) {}

//   async googleLogin() {
//     const provider = new GoogleAuthProvider();
//     try {
//       const result = await signInWithPopup(this.auth, provider);
//       const user = result.user;

//       // Save user in Firestore
//       await this.saveUser(user);

//       // Add login history
//       await this.addHistory(user.uid, 'User logged in with Google');

//       this.router.navigate(['/home']);
//     } catch (error) {
//       console.error('Login error:', error);
//     }
//   }

//   private async saveUser(user: User) {
//     const userRef = doc(this.firestore, `users/${user.uid}`);
//     await setDoc(userRef, {
//       uid: user.uid,
//       name: user.displayName,
//       email: user.email,
//       photoURL: user.photoURL,
//       lastLogin: new Date()
//     }, { merge: true });
//   }

//   private async addHistory(uid: string, action: string) {
//     const historyRef = collection(this.firestore, `users/${uid}/history`);
//     await addDoc(historyRef, {
//       action,
//       timestamp: new Date()
//     });
//   }

//   async logout() {
//     await this.auth.signOut();
//     this.router.navigate(['/login']);
//   }

//     currentUser(): User | null {
//     return this.auth.currentUser;
//   }
// }
