import { createReducer, on } from '@ngrx/store';
import { addEvent } from '../actions/event.actions';
import { Event } from '../../models/event.model';

export interface EventState {
  events: Event[];
}

export const initialState: EventState = {
  events: []
};

export const eventReducer = createReducer(
  initialState,

  on(addEvent, (state, { event }) => ({
    ...state,
    events: [...state.events, event]
  }))
);