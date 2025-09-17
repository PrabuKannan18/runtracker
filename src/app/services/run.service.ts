// src/app/services/run.service.ts
import { Injectable } from '@angular/core';
import { Firestore, doc, getDoc, setDoc, updateDoc } from '@angular/fire/firestore';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RunService {
  public activeRun$ = new BehaviorSubject<any>(null);

  constructor(private firestore: Firestore) {}

  async createActiveRun(runId: string, challengerId: string, distance: number) {
    const runRef = doc(this.firestore, 'active_runs', runId);
    const runData = {
      challengerId: challengerId,
      distance: distance,
      participants: [{
        userId: challengerId,
        distance: 0,
        time: 0,
        completed: false
      }]
    };
    await setDoc(runRef, runData);
    this.activeRun$.next(runData);
  }

  async getActiveRun(runId: string) {
    const runRef = doc(this.firestore, 'active_runs', runId);
    const runSnap = await getDoc(runRef);
    if (runSnap.exists()) {
      this.activeRun$.next(runSnap.data());
    }
  }

  async updateParticipantData(runId: string, userId: string, distance: number, time: number) {
    const runRef = doc(this.firestore, 'active_runs', runId);
    await updateDoc(runRef, {
      [`participants.${userId}`]: { distance, time, completed: distance >= this.activeRun$.value.distance }
    });
    this.getActiveRun(runId); // Refresh data
  }
}