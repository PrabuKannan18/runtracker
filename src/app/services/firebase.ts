import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { environment } from 'src/environments/environment';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
import { limit, orderBy } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private app;
  private auth;
  private firestore;

  public user$ = new BehaviorSubject<User | null>(null);
  runs$ = new BehaviorSubject<any[]>([]);

  constructor(private router: Router) {
    this.app = initializeApp(environment.firebase);
    this.auth = getAuth(this.app);
    this.firestore = getFirestore(this.app);

    onAuthStateChanged(this.auth, (user) => {
      this.user$.next(user);
    });
  }

  // Google Sign-In
  async googleSignIn() {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(this.auth, provider);
      const user = result.user;
      // Store user info in Firestore if it's their first login
      const userRef = doc(this.firestore, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          displayName: user.displayName,
          photoURL: user.photoURL,
          email: user.email,
          friends: []
        });
      }
      // this.router.navigate(['/home']);
      console.log("Successfully logged in with Google:", user.displayName);
    } catch (error) {
      console.error("Error during Google Sign-In:", error);
    }
  }

  // Sign-Out
  async signOut() {
    await signOut(this.auth);
  }

  // Get all users (friends)
  async getUsers() {
    const usersRef = collection(this.firestore, 'users');
    const q = query(usersRef, where('uid', '!=', this.user$.value?.uid));
    const querySnapshot = await getDocs(q);
    const users = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return users;
  }

  // Add a new run record
  async addRunRecord(data: { userId: string,userName:string | null | undefined, friendId: string | null, time: number, distance: number }) {
    const runsRef = collection(this.firestore, 'runs');
    await addDoc(runsRef, {
      ...data,
      timestamp: Timestamp.now()
    });
  }

  // Get run history for a user
  async getRunHistory(userId: string) {
    const runsRef = collection(this.firestore, 'runs');
    const q = query(runsRef, where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    const history = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return history;
  }

  //   async getRecentRuns() {
  //   const runsRef = collection(this.firestore, 'runs');
  //   console.log('run--2',runsRef)
  //   const q = query(runsRef, orderBy('timestamp', 'desc'), limit(5)); 
  //   const querySnapshot = await getDocs(q);
  //   const runs = querySnapshot.docs.map(doc => doc.data());
  //   console.log("Fetched recent runs:", runs);
  //    this.runs$.next(runs);
  //   return runs;
  // }

  // Other Firebase-related methods can be added here
}