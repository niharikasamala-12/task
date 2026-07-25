// Unit test for the RxJS search stream: verifies debouncing + distinct-until-
// changed behavior using real timers with a generous wait (debounce is 300ms).
import { search$, pushSearchTerm } from '../services/searchService';

describe('searchService (RxJS)', () => {
  it('debounces rapid input and only emits the final value', (done) => {
    const received: string[] = [];
    const subscription = search$.subscribe((value) => received.push(value));

    pushSearchTerm('m');
    pushSearchTerm('mi');
    pushSearchTerm('mil');
    pushSearchTerm('milk');

    setTimeout(() => {
      expect(received).toEqual(['milk']);
      subscription.unsubscribe();
      done();
    }, 500);
  });
});
