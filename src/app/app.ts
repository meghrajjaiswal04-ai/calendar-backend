import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { addEvent } from './store/actions/event.actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  eventName = '';
  eventDate = '';

  events$: Observable<any>;

  constructor(private store: Store<any>) {
    this.events$ = this.store.select(state => state.events.events);
  }

  addNewEvent() {

    const newEvent = {
      id: Date.now(),
      name: this.eventName,
      date: this.eventDate
    };

    this.store.dispatch(addEvent({ event: newEvent }));

    this.eventName = '';
    this.eventDate = '';
  }
}