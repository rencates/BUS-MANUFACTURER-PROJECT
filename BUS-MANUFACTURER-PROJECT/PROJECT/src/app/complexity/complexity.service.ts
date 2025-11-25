import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComplexityService {
  private totalScoreSubject = new BehaviorSubject<number>(0);
  totalScore$ = this.totalScoreSubject.asObservable();

  updateTotalScore(score: number) {
    this.totalScoreSubject.next
  }

}