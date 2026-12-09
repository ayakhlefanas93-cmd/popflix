const MONTHS = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

/**
 * Convertit une date OMDb ("15 Aug 2014") au format français "15/08/2014".
 * Retourne null si la date est absente ou illisible.
 * @param {string | null | undefined} omdbDate
 * @returns {string | null}
 */
export function formatFrenchDate(omdbDate) {
  if (!omdbDate) return null;

  const match = /^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/.exec(omdbDate.trim());
  if (!match) return null;

  const [, day, monthName, year] = match;
  const month = MONTHS[monthName];
  if (!month) return null;

  return `${day.padStart(2, '0')}/${month}/${year}`;
}
