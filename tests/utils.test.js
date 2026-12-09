import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatFrenchDate } from '../src/utils/date.js';
import { splitList, truncate } from '../src/utils/text.js';
import { Movie } from '../src/models/Movie.js';

test('formatFrenchDate convertit une date OMDb en jj/mm/aaaa', () => {
  assert.equal(formatFrenchDate('15 Aug 2014'), '15/08/2014');
  assert.equal(formatFrenchDate('5 Jan 2020'), '05/01/2020');
  assert.equal(formatFrenchDate('N/A'), null);
  assert.equal(formatFrenchDate(null), null);
});

test('truncate coupe sans casser les mots', () => {
  assert.equal(truncate('Un film très long', 10), 'Un film…');
  assert.equal(truncate('Court', 10), 'Court');
});

test('splitList découpe une liste OMDb', () => {
  assert.deepEqual(splitList('Action, Drama , Sci-Fi'), ['Action', 'Drama', 'Sci-Fi']);
  assert.deepEqual(splitList(null), []);
});

test('Movie nettoie les valeurs "N/A"', () => {
  const movie = new Movie({
    imdbID: 'tt0816692',
    Title: 'Interstellar',
    Poster: 'N/A',
    Genre: 'Adventure, Drama',
    DVD: '31 Mar 2015',
    Ratings: [{ Source: 'Internet Movie Database', Value: '8.7/10' }],
  });
  assert.equal(movie.poster, null);
  assert.deepEqual(movie.genres, ['Adventure', 'Drama']);
  assert.equal(movie.dvdDate, '31/03/2015');
  assert.equal(movie.detailsUrl, 'movie.html?id=tt0816692');
  assert.deepEqual(movie.ratings, [{ source: 'Internet Movie Database', value: '8.7/10' }]);
});
