import { Component, computed, signal } from '@angular/core';
import { from, map, of, pipe, switchMap } from 'rxjs';
import { count } from 'rxjs/internal/operators/count';

/** Phase 1 — standalone component, signal state, computed, @if / @for. */
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly count = signal(0);
  readonly doubled = computed(() => this.count() * 2);
  readonly numbers$ = of(10, 20, 30, 40);

  

  readonly lines = signal([
    { code: '4000', name: 'Book income' },
    { code: '5000', name: 'Meals (permanent)' },
  ]);

  readonly employees$ = from([
  { id: 1, name: 'Rohith', salary: 40000 },
  { id: 2, name: 'Raj', salary: 50000 },
  { id: 3, name: 'Kiran', salary: 60000 }
  ]);

  constructor() {
    //this.count.set(20);
    // this.numbers$.pipe(
    //       map(num => num * 2)
    //       ).subscribe(result => console.log(result));


    // this.employees$.pipe(
    //   map(employee => ({ ...employee, salary: employee.salary * 1.1 }))
    // ).subscribe(updatedEmployee => console.log(updatedEmployee));


    this.employees$.pipe(
      switchMap(employee => of(employee.salary * 2))
    ).subscribe(result => console.log(result));
  }
  inc() {
    this.count.update((n) => n + 1);
  }

  dec() {
    this.count.update((n) => n - 1);
  }
}
