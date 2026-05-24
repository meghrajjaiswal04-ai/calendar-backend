import { createAction, props } from '@ngrx/store';
import { Event } from '../../models/event.model';

export const addEvent = createAction(
  '[Event] Add Event',
  props<{ event: Event }>()
);