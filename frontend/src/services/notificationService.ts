// RxJS-powered notification (toast) stream.
//
// Any part of the app can call `notify()` to push a message; the
// <NotificationToast /> component subscribes to `notification$` and displays it.
import { Subject } from 'rxjs';
import { Notification } from '../types';

const notificationSubject = new Subject<Notification>();
export const notification$ = notificationSubject.asObservable();

let nextId = 1;

export function notify(message: string, type: Notification['type'] = 'info'): void {
  notificationSubject.next({ id: nextId++, message, type });
}
