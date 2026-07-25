// RxJS-powered search stream.
//
// Every keystroke pushes a value into `searchSubject`. Consumers subscribe to
// `search$`, which debounces rapid typing (300ms) and ignores repeated
// identical values, so we don't spam the API on every keystroke.
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

export const searchSubject = new Subject<string>();

export const search$ = searchSubject.pipe(
  debounceTime(300),
  distinctUntilChanged()
);

/** Call this from an input's onChange handler. */
export function pushSearchTerm(term: string): void {
  searchSubject.next(term);
}
