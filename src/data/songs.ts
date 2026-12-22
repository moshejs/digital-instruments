/**
 * The songbook shared by every instrument.
 *
 * Every melody is public domain / traditional. Each was transcribed and then
 * independently re-derived note-by-note by a second pass that corrected errors
 * (e.g. Scarborough Fair restored to its raised-sixth Dorian mode).
 * The six carols at the end were set from the Open Hymnal Project's public-domain scores
 * (openhymnal.org), moved into C major or A minor, and checked against a second source.
 * All notes sit between C4 and C6, so they fit both the steelpan and the theremin.
 */
import { REST, canonicalNote } from '../lib/music';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface NoteEvent {
  /** Scientific pitch, sharp-spelled ("A#4"), or "REST". */
  note: string;
  /** Duration in beats: quarter = 1, eighth = 0.5, half = 2. */
  beats: number;
  /** Lyric or solfège syllable shown in the guide; may be empty. */
  lyric: string;
}

export interface Song {
  id: string;
  title: string;
  origin: string;
  key: string;
  tempo: number;
  timeSignature: string;
  difficulty: Difficulty;
  description: string;
  notes: NoteEvent[];
  /**
   * false: the song is in every instrument's song list and opens from
   * /kalimba/?song=<id>, but has no page of its own.
   */
  ownPage?: false;
}

type Raw = [note: string, beats: number, lyric?: string];

function song(meta: Omit<Song, 'notes'>, seq: Raw[]): Song {
  return {
    ...meta,
    notes: seq.map(([note, beats, lyric = '']) => ({ note: canonicalNote(note), beats, lyric })),
  };
}

export const SONGS: Song[] = [
  song(
    {
      id: 'twinkle-twinkle',
      title: 'Twinkle Twinkle Little Star',
      origin: 'French folk tune, 1761',
      key: 'C major',
      tempo: 100,
      timeSignature: '4/4',
      difficulty: 'Easy',
      description: 'The gentlest start — small steps that teach you where the notes live.',
    },
    [
      ['C4', 1, 'Twin-'], ['C4', 1, 'kle'], ['G4', 1, 'twin-'], ['G4', 1, 'kle'], ['A4', 1, 'lit-'], ['A4', 1, 'tle'], ['G4', 2, 'star'],
      ['F4', 1, 'How'], ['F4', 1, 'I'], ['E4', 1, 'won-'], ['E4', 1, 'der'], ['D4', 1, 'what'], ['D4', 1, 'you'], ['C4', 2, 'are'],
      ['G4', 1, 'Up'], ['G4', 1, 'a-'], ['F4', 1, 'bove'], ['F4', 1, 'the'], ['E4', 1, 'world'], ['E4', 1, 'so'], ['D4', 2, 'high'],
      ['G4', 1, 'Like'], ['G4', 1, 'a'], ['F4', 1, 'dia-'], ['F4', 1, 'mond'], ['E4', 1, 'in'], ['E4', 1, 'the'], ['D4', 2, 'sky'],
      ['C4', 1, 'Twin-'], ['C4', 1, 'kle'], ['G4', 1, 'twin-'], ['G4', 1, 'kle'], ['A4', 1, 'lit-'], ['A4', 1, 'tle'], ['G4', 2, 'star'],
      ['F4', 1, 'How'], ['F4', 1, 'I'], ['E4', 1, 'won-'], ['E4', 1, 'der'], ['D4', 1, 'what'], ['D4', 1, 'you'], ['C4', 2, 'are'],
    ],
  ),
  song(
    {
      id: 'mary-had-a-little-lamb',
      title: 'Mary Had a Little Lamb',
      origin: 'American nursery rhyme, 1830',
      key: 'C major',
      tempo: 100,
      timeSignature: '4/4',
      difficulty: 'Easy',
      description: 'Four neighbouring notes and one leap — a classroom favourite to learn first.',
    },
    [
      ['E4', 1, 'Ma-'], ['D4', 1, 'ry'], ['C4', 1, 'had'], ['D4', 1, 'a'], ['E4', 1, 'lit-'], ['E4', 1, 'tle'], ['E4', 2, 'lamb,'],
      ['D4', 1, 'lit-'], ['D4', 1, 'tle'], ['D4', 2, 'lamb,'], ['E4', 1, 'lit-'], ['G4', 1, 'tle'], ['G4', 2, 'lamb,'],
      ['E4', 1, 'Ma-'], ['D4', 1, 'ry'], ['C4', 1, 'had'], ['D4', 1, 'a'], ['E4', 1, 'lit-'], ['E4', 1, 'tle'], ['E4', 1, 'lamb,'],
      ['E4', 1, 'its'], ['D4', 1, 'fleece'], ['D4', 1, 'was'], ['E4', 1, 'white'], ['D4', 1, 'as'], ['C4', 4, 'snow.'],
    ],
  ),
  song(
    {
      id: 'ode-to-joy',
      title: 'Ode to Joy',
      origin: 'Beethoven, Symphony No. 9, 1824',
      key: 'C major',
      tempo: 100,
      timeSignature: '4/4',
      difficulty: 'Easy',
      description: 'Almost entirely stepwise — the melody everyone can hum.',
    },
    [
      ['E4', 1, 'Joy-'], ['E4', 1, 'ful,'], ['F4', 1, 'joy-'], ['G4', 1, 'ful,'], ['G4', 1, 'we'], ['F4', 1, 'a-'], ['E4', 1, 'dore'], ['D4', 1, 'thee'],
      ['C4', 1, 'God'], ['C4', 1, 'of'], ['D4', 1, 'glo-'], ['E4', 1, 'ry,'], ['E4', 1.5, 'Lord'], ['D4', 0.5, 'of'], ['D4', 2, 'love'],
      ['E4', 1, 'Hearts'], ['E4', 1, 'un-'], ['F4', 1, 'fold'], ['G4', 1, 'like'], ['G4', 1, 'flowers'], ['F4', 1, 'be-'], ['E4', 1, 'fore'], ['D4', 1, 'thee'],
      ['C4', 1, 'op-'], ['C4', 1, 'ening'], ['D4', 1, 'to'], ['E4', 1, 'the'], ['D4', 1.5, 'sun'], ['C4', 0.5, 'a-'], ['C4', 2, 'bove'],
    ],
  ),
  song(
    {
      id: 'when-the-saints',
      title: 'When the Saints Go Marching In',
      origin: 'American gospel standard',
      key: 'C major',
      tempo: 120,
      timeSignature: '4/4',
      difficulty: 'Medium',
      description: 'Five notes, C to G, with an irresistible calypso bounce.',
    },
    [
      ['C4', 1, 'Oh'], ['E4', 1, 'when'], ['F4', 1, 'the'], ['G4', 2, 'saints'], [REST, 1],
      ['C4', 1, 'go'], ['E4', 1, 'march-'], ['F4', 1, 'ing'], ['G4', 2, 'in'], [REST, 1],
      ['C4', 1, 'Oh'], ['E4', 1, 'when'], ['F4', 1, 'the'], ['G4', 2, 'saints'], ['E4', 1, 'go'], ['C4', 1, 'march-'], ['E4', 1, 'ing'], ['D4', 3, 'in'], [REST, 1],
      ['E4', 1, 'Oh'], ['E4', 1, 'how'], ['D4', 1, 'I'], ['C4', 1, 'want'], ['C4', 1, 'to'], ['E4', 1, 'be'], ['G4', 1, 'in'], ['G4', 1, 'that'], ['G4', 1, 'num-'], ['F4', 2, 'ber'], [REST, 1],
      ['E4', 1, 'When'], ['F4', 1, 'the'], ['G4', 2, 'saints'], ['E4', 1, 'go'], ['C4', 1, 'march-'], ['D4', 1, 'ing'], ['C4', 4, 'in'],
    ],
  ),
  song(
    {
      id: 'amazing-grace',
      title: 'Amazing Grace',
      origin: 'Hymn tune "New Britain", 1829',
      key: 'G major',
      tempo: 72,
      timeSignature: '3/4',
      difficulty: 'Medium',
      description: 'A lilting hymn in three that climbs to a long, ringing D5.',
    },
    [
      ['D4', 1, 'A-'], ['G4', 2, 'ma-'], ['B4', 0.5, 'zing'], ['G4', 0.5], ['B4', 2, 'grace'], ['A4', 1, 'how'], ['G4', 2, 'sweet'], ['E4', 1, 'the'], ['D4', 2, 'sound'],
      ['D4', 1, 'that'], ['G4', 2, 'saved'], ['B4', 0.5, 'a'], ['G4', 0.5], ['B4', 2, 'wretch'], ['A4', 1, 'like'], ['D5', 3, 'me'],
      ['D5', 1, 'I'], ['B4', 2, 'once'], ['G4', 0.5, 'was'], ['B4', 0.5], ['A4', 2, 'lost'], ['G4', 1, 'but'], ['E4', 2, 'now'], ['D4', 1, 'am'], ['D4', 2, 'found'],
      ['D4', 1, 'was'], ['G4', 2, 'blind'], ['B4', 0.5, 'but'], ['G4', 0.5], ['B4', 2, 'now'], ['A4', 1, 'I'], ['G4', 2, 'see'], ['D4', 1], ['G4', 3],
    ],
  ),
  song(
    {
      id: 'oh-susanna',
      title: 'Oh! Susanna',
      origin: 'Stephen Foster, 1848',
      key: 'C major',
      tempo: 120,
      timeSignature: '2/4',
      difficulty: 'Medium',
      description: 'A bouncy, syncopated campfire romp — quick eighth notes keep you honest.',
    },
    [
      ['C4', 0.5, 'I'], ['D4', 0.5, 'come'], ['E4', 1, 'from'], ['G4', 1, 'Al-'], ['G4', 0.5, 'a-'], ['A4', 0.5, 'ba-'], ['G4', 1, 'ma'], ['E4', 1, 'with'],
      ['C4', 0.5, 'my'], ['D4', 0.5, 'ban-'], ['E4', 1, 'jo'], ['D4', 0.5, 'on'], ['C4', 0.5, 'my'], ['D4', 2, 'knee'], [REST, 0.5],
      ['C4', 0.5, "I'm"], ['D4', 0.5, "goin'"], ['E4', 1, 'to'], ['G4', 1, 'Lou-'], ['G4', 0.5, 'si-'], ['A4', 0.5, 'an-'], ['G4', 1, 'a'], ['E4', 1, 'my'],
      ['C4', 0.5, 'true'], ['D4', 0.5, 'love'], ['E4', 1, 'for'], ['D4', 1, 'to'], ['C4', 2, 'see'], [REST, 0.5],
      ['F4', 1, 'Oh!'], ['F4', 1, 'Su-'], ['A4', 1, 'san-'], ['A4', 1, 'na'], ['G4', 0.5, 'oh'], ['E4', 0.5, "don't"], ['C4', 1, 'you'], ['D4', 1, 'cry'], ['E4', 1, 'for'], ['D4', 2, 'me'], [REST, 0.5],
      ['C4', 0.5, 'I'], ['D4', 0.5, 'come'], ['E4', 1, 'from'], ['G4', 1, 'Al-'], ['G4', 0.5, 'a-'], ['A4', 0.5, 'ba-'], ['G4', 1, 'ma'], ['E4', 1, 'with'],
      ['C4', 0.5, 'my'], ['D4', 0.5, 'ban-'], ['E4', 1, 'jo'], ['E4', 1, 'on'], ['D4', 0.5, 'my'], ['C4', 2, 'knee'],
    ],
  ),
  song(
    {
      id: 'greensleeves',
      title: 'Greensleeves',
      origin: 'English folk air, 16th century',
      key: 'A minor',
      tempo: 90,
      timeSignature: '6/8',
      difficulty: 'Medium',
      description: 'A haunting minor-key air in a rocking 6/8 lilt.',
    },
    [
      ['A4', 1, 'la'], ['C5', 1.5, 'do'], ['D5', 0.5, 're'], ['E5', 1, 'mi'], ['F5', 0.5, 'fa'], ['E5', 0.5, 'mi'], ['D5', 1.5, 're'], ['B4', 0.5, 'ti'],
      ['G4', 1, 'sol'], ['A4', 0.5, 'la'], ['B4', 0.5, 'ti'], ['C5', 1, 'do'], ['A4', 0.5, 'la'], ['A4', 1.5, 'la'], ['G#4', 0.5, 'si'], ['A4', 1, 'la'],
      ['B4', 0.5, 'ti'], ['G#4', 0.5, 'si'], ['E4', 1.5, 'mi'], [REST, 0.5],
      ['A4', 1, 'la'], ['C5', 1.5, 'do'], ['D5', 0.5, 're'], ['E5', 1, 'mi'], ['F5', 0.5, 'fa'], ['E5', 0.5, 'mi'], ['D5', 1.5, 're'], ['B4', 0.5, 'ti'],
      ['G4', 1, 'sol'], ['A4', 0.5, 'la'], ['B4', 0.5, 'ti'], ['C5', 1, 'do'], ['B4', 0.5, 'ti'], ['A4', 1.5, 'la'], ['G#4', 0.5, 'si'], ['A4', 1, 'la'],
      ['B4', 0.5, 'ti'], ['G#4', 0.5, 'si'], ['E4', 1.5, 'mi'], [REST, 0.5], ['A4', 3, 'la'],
    ],
  ),
  song(
    {
      id: 'scarborough-fair',
      title: 'Scarborough Fair',
      origin: 'English ballad, traditional',
      key: 'E Dorian',
      tempo: 96,
      timeSignature: '3/4',
      difficulty: 'Medium',
      description: 'An eerie ballad in true Dorian mode — slow, floating, and modal.',
    },
    [
      ['E4', 1, 'do'], ['E4', 2, 'do'], ['B4', 2, 'sol'], ['A4', 0.5, 'fa'], ['B4', 0.5, 'sol'], ['C#5', 2, 'la'], ['B4', 1, 'sol'], ['A4', 2, 'fa'], ['G4', 1, 'me'],
      ['E4', 1, 'do'], ['E4', 1, 'do'], ['D4', 1, 'te'], ['E4', 2, 'do'], [REST, 1],
      ['E4', 1, 'do'], ['E4', 2, 'do'], ['B4', 2, 'sol'], ['A4', 0.5, 'fa'], ['B4', 0.5, 'sol'], ['C#5', 2, 'la'], ['B4', 1, 'sol'], ['A4', 2, 'fa'], ['G4', 1, 'me'],
      ['E4', 2, 'do'], ['F#4', 1, 're'], ['G4', 1.5, 'me'], ['F#4', 0.5, 're'], ['E4', 1, 'do'], ['D4', 2, 'te'], [REST, 1],
      ['D4', 2, 'te'], ['G4', 1, 'me'], ['G4', 1, 'me'], ['A4', 1.5, 'fa'], ['G4', 0.5, 'me'], ['F#4', 1, 're'], ['E4', 2, 'do'], ['F#4', 1, 're'], ['B4', 1, 'sol'], ['A4', 1, 'fa'], ['B4', 2, 'sol'], [REST, 1],
      ['E5', 2, 'do'], ['B4', 1, 'sol'], ['A4', 0.5, 'fa'], ['B4', 0.5, 'sol'], ['C#5', 2, 'la'], ['B4', 1, 'sol'], ['A4', 2, 'fa'], ['G4', 1, 'me'], ['E4', 2, 'do'], ['F#4', 1, 're'], ['E4', 2, 'do'],
    ],
  ),
  song(
    {
      id: 'londonderry-air',
      title: 'Londonderry Air (Danny Boy)',
      origin: 'Irish air, traditional',
      key: 'F major',
      tempo: 66,
      timeSignature: '4/4',
      difficulty: 'Hard',
      description: 'A soaring Irish air with wide, expressive leaps — the showpiece.',
    },
    [
      ['E4', 0.5, 'ti'], ['F4', 0.5, 'do'], ['G4', 0.5, 're'], ['A4', 1.5, 'mi'], ['G4', 0.5, 're'], ['A4', 0.5, 'mi'], ['D5', 0.5, 'la'], ['C5', 0.5, 'so'], ['A4', 0.5, 'mi'], ['G4', 0.5, 're'], ['F4', 0.5, 'do'], ['D4', 1.5, 'la'],
      ['F4', 0.5, 'do'], ['A4', 0.5, 'mi'], ['Bb4', 0.5, 'fa'], ['C5', 1.5, 'so'], ['D5', 0.5, 'la'], ['C5', 0.5, 'so'], ['A4', 0.5, 'mi'], ['F4', 0.5, 'do'], ['A4', 0.5, 'mi'], ['G4', 2, 're'], [REST, 0.5],
      ['E4', 0.5, 'ti'], ['F4', 0.5, 'do'], ['G4', 0.5, 're'], ['A4', 1.5, 'mi'], ['G4', 0.5, 're'], ['A4', 0.5, 'mi'], ['D5', 0.5, 'la'], ['C5', 0.5, 'so'], ['A4', 0.5, 'mi'], ['G4', 0.5, 're'], ['F4', 0.5, 'do'], ['D4', 1.5, 'la'],
      ['E4', 0.5, 'ti'], ['F4', 0.5, 'do'], ['G4', 0.5, 're'], ['A4', 1.5, 'mi'], ['Bb4', 0.5, 'fa'], ['A4', 0.5, 'mi'], ['G4', 0.5, 're'], ['F4', 0.5, 'do'], ['G4', 0.5, 're'], ['F4', 4, 'do'],
    ],
  ),
  song(
    {
      id: 'jingle-bells',
      title: 'Jingle Bells',
      origin: 'James Lord Pierpont, 1857',
      key: 'C major',
      tempo: 120,
      timeSignature: '4/4',
      difficulty: 'Easy',
      description: 'The chorus everyone knows. Mostly one note played three times, with a jump up for "hey!"',
    },
    [
      ['E4', 1, 'Jin-'], ['E4', 1, 'gle'], ['E4', 2, 'bells'], ['E4', 1, 'jin-'], ['E4', 1, 'gle'], ['E4', 2, 'bells'],
      ['E4', 1, 'jin-'], ['G4', 1, 'gle'], ['C4', 1.5, 'all'], ['D4', 0.5, 'the'], ['E4', 4, 'way'],
      ['F4', 1, 'Oh'], ['F4', 1, 'what'], ['F4', 1.5, 'fun'], ['F4', 0.5, 'it'], ['F4', 1, 'is'], ['E4', 1, 'to'], ['E4', 1, 'ride'], ['E4', 0.5, 'in'], ['E4', 0.5, 'a'],
      ['E4', 1, 'one-'], ['D4', 1, 'horse'], ['D4', 1, 'o-'], ['E4', 1, 'pen'], ['D4', 2, 'sleigh'], ['G4', 2, 'hey!'],
      ['E4', 1, 'Jin-'], ['E4', 1, 'gle'], ['E4', 2, 'bells'], ['E4', 1, 'jin-'], ['E4', 1, 'gle'], ['E4', 2, 'bells'],
      ['E4', 1, 'jin-'], ['G4', 1, 'gle'], ['C4', 1.5, 'all'], ['D4', 0.5, 'the'], ['E4', 4, 'way'],
      ['F4', 1, 'Oh'], ['F4', 1, 'what'], ['F4', 1.5, 'fun'], ['F4', 0.5, 'it'], ['F4', 1, 'is'], ['E4', 1, 'to'], ['E4', 1, 'ride'], ['E4', 0.5, 'in'], ['E4', 0.5, 'a'],
      ['G4', 1, 'one-'], ['G4', 1, 'horse'], ['F4', 1, 'o-'], ['D4', 1, 'pen'], ['C4', 4, 'sleigh'],
    ],
  ),
  song(
    {
      id: 'silent-night',
      title: 'Silent Night',
      origin: 'Franz Xaver Gruber, 1818',
      key: 'C major',
      tempo: 84,
      timeSignature: '6/8',
      difficulty: 'Medium',
      description: 'A slow rocking lullaby in six. Let the long notes ring and it sings itself.',
    },
    [
      ['G4', 1.5, 'Si-'], ['A4', 0.5], ['G4', 1, 'lent'], ['E4', 3, 'night'],
      ['G4', 1.5, 'ho-'], ['A4', 0.5], ['G4', 1, 'ly'], ['E4', 3, 'night'],
      ['D5', 2, 'All'], ['D5', 1, 'is'], ['B4', 3, 'calm'], ['C5', 2, 'all'], ['C5', 1, 'is'], ['G4', 3, 'bright'],
      ['A4', 2, 'Round'], ['A4', 1, 'yon'], ['C5', 1.5, 'vir-'], ['B4', 0.5], ['A4', 1, 'gin'], ['G4', 1.5, 'mo-'], ['A4', 0.5, 'ther'], ['G4', 1, 'and'], ['E4', 3, 'child'],
      ['A4', 2, 'Ho-'], ['A4', 1, 'ly'], ['C5', 1.5, 'in-'], ['B4', 0.5, 'fant'], ['A4', 1, 'so'], ['G4', 1.5, 'ten-'], ['A4', 0.5, 'der'], ['G4', 1, 'and'], ['E4', 3, 'mild'],
      ['D5', 2, 'Sleep'], ['D5', 1, 'in'], ['F5', 1.5, 'hea-'], ['D5', 0.5, 'ven-'], ['B4', 1, 'ly'], ['C5', 3, 'peace'], ['E5', 3, 'Sleep'],
      ['C5', 1.5, 'in'], ['G4', 0.5], ['E4', 1, 'hea-'], ['G4', 1.5, 'ven-'], ['F4', 0.5, 'ly'], ['D4', 1], ['C4', 6, 'peace'],
    ],
  ),
  song(
    {
      id: 'we-wish-you-a-merry-christmas',
      title: 'We Wish You a Merry Christmas',
      origin: 'English West Country carol, traditional',
      key: 'C major',
      tempo: 132,
      timeSignature: '3/4',
      difficulty: 'Medium',
      description: 'A brisk waltz that steps up the scale three times, each phrase a note higher than the last.',
    },
    [
      ['G4', 1, 'We'],
      ['C5', 1, 'wish'], ['C5', 0.5, 'you'], ['D5', 0.5, 'a'], ['C5', 0.5, 'mer-'], ['B4', 0.5, 'ry'], ['A4', 1, 'Christ-'], ['A4', 1, 'mas'], ['A4', 1, 'we'],
      ['D5', 1, 'wish'], ['D5', 0.5, 'you'], ['E5', 0.5, 'a'], ['D5', 0.5, 'mer-'], ['C5', 0.5, 'ry'], ['B4', 1, 'Christ-'], ['G4', 1, 'mas'], ['G4', 1, 'we'],
      ['E5', 1, 'wish'], ['E5', 0.5, 'you'], ['F5', 0.5, 'a'], ['E5', 0.5, 'mer-'], ['D5', 0.5, 'ry'], ['C5', 1, 'Christ-'], ['A4', 1, 'mas'], ['G4', 0.5, 'and'], ['G4', 0.5, 'a'],
      ['A4', 1, 'hap-'], ['D5', 1, 'py'], ['B4', 1, 'new'], ['C5', 3, 'year'],
    ],
  ),
  song(
    {
      id: 'auld-lang-syne',
      title: 'Auld Lang Syne',
      origin: 'Scottish traditional tune; words by Robert Burns, 1788',
      key: 'C major',
      tempo: 84,
      timeSignature: '4/4',
      difficulty: 'Medium',
      description: 'The New Year song. Dotted rhythms give it its lilt; lean on the long first note of each bar.',
    },
    [
      ['G4', 1, 'Should'],
      ['C5', 1.5, 'auld'], ['C5', 0.5, 'ac-'], ['C5', 1, 'quain-'], ['E5', 1, 'tance'], ['D5', 1.5, 'be'], ['C5', 0.5, 'for-'], ['D5', 1, 'got'], ['E5', 1, 'and'],
      ['C5', 1.5, 'nev-'], ['C5', 0.5, 'er'], ['E5', 1, 'brought'], ['G5', 1, 'to'], ['A5', 3, 'mind'], ['A5', 1, 'Should'],
      ['G5', 1.5, 'auld'], ['E5', 0.5, 'ac-'], ['E5', 1, 'quain-'], ['C5', 1, 'tance'], ['D5', 1.5, 'be'], ['C5', 0.5, 'for-'], ['D5', 1, 'got'], ['E5', 1, 'and'],
      ['C5', 1.5, 'days'], ['A4', 0.5, 'of'], ['A4', 1, 'auld'], ['G4', 1, 'lang'], ['C5', 3, 'syne'],
    ],
  ),
  song(
    {
      id: 'happy-birthday',
      title: 'Happy Birthday',
      origin: 'Mildred and Patty Hill, "Good Morning to All", 1893',
      key: 'C major',
      tempo: 100,
      timeSignature: '3/4',
      difficulty: 'Easy',
      description: 'Short and useful. The big octave leap on the third "birthday" is the only stretch.',
    },
    [
      ['G4', 0.75, 'Hap-'], ['G4', 0.25, 'py'], ['A4', 1, 'birth-'], ['G4', 1, 'day'], ['C5', 1, 'to'], ['B4', 2, 'you'],
      ['G4', 0.75, 'Hap-'], ['G4', 0.25, 'py'], ['A4', 1, 'birth-'], ['G4', 1, 'day'], ['D5', 1, 'to'], ['C5', 2, 'you'],
      ['G4', 0.75, 'Hap-'], ['G4', 0.25, 'py'], ['G5', 1, 'birth-'], ['E5', 1, 'day'], ['C5', 1, 'dear'], ['B4', 1, 'friend'], ['A4', 1],
      ['F5', 0.75, 'Hap-'], ['F5', 0.25, 'py'], ['E5', 1, 'birth-'], ['C5', 1, 'day'], ['D5', 1, 'to'], ['C5', 2, 'you'],
    ],
  ),
  song(
    {
      id: 'frere-jacques',
      title: 'Frère Jacques (Are You Sleeping?)',
      origin: 'French nursery round, 18th century',
      key: 'C major',
      tempo: 108,
      timeSignature: '4/4',
      difficulty: 'Easy',
      description: 'Every phrase plays twice, so you learn it in half the time. It works as a round, too.',
    },
    [
      ['C5', 1, 'Are'], ['D5', 1, 'you'], ['E5', 1, 'sleep-'], ['C5', 1, 'ing'], ['C5', 1, 'are'], ['D5', 1, 'you'], ['E5', 1, 'sleep-'], ['C5', 1, 'ing'],
      ['E5', 1, 'Bro-'], ['F5', 1, 'ther'], ['G5', 2, 'John'], ['E5', 1, 'Bro-'], ['F5', 1, 'ther'], ['G5', 2, 'John'],
      ['G5', 0.5, 'Morn-'], ['A5', 0.5, 'ing'], ['G5', 0.5, 'bells'], ['F5', 0.5, 'are'], ['E5', 1, 'ring-'], ['C5', 1, 'ing'],
      ['G5', 0.5, 'morn-'], ['A5', 0.5, 'ing'], ['G5', 0.5, 'bells'], ['F5', 0.5, 'are'], ['E5', 1, 'ring-'], ['C5', 1, 'ing'],
      ['C5', 1, 'Ding'], ['G4', 1, 'dang'], ['C5', 2, 'dong'], ['C5', 1, 'ding'], ['G4', 1, 'dang'], ['C5', 2, 'dong'],
    ],
  ),
  song(
    {
      id: 'joy-to-the-world',
      title: 'Joy to the World',
      origin: 'Tune by Lowell Mason, 1836; words by Isaac Watts, 1719',
      key: 'C major',
      tempo: 80,
      timeSignature: '2/4',
      difficulty: 'Medium',
      description: 'It opens with a whole scale, top to bottom. Then it climbs back up to where it began.',
      ownPage: false,
    },
    [
      ['C5', 1, 'Joy'], ['B4', 0.75, 'to'], ['A4', 0.25, 'the'], ['G4', 1.5, 'world,'], ['F4', 0.5, 'the'], ['E4', 1, 'Lord'], ['D4', 1, 'is'], ['C4', 1.5, 'come!'], ['G4', 0.5, 'Let'],
      ['A4', 1.5, 'earth'], ['A4', 0.5, 're-'], ['B4', 1.5, 'ceive'], ['B4', 0.5, 'her'], ['C5', 1.5, 'King;'], ['C5', 0.5, 'Let'],
      ['C5', 0.5, 'ev-'], ['B4', 0.5], ['A4', 0.5, "'ry"], ['G4', 0.5], ['G4', 0.75, 'heart'], ['F4', 0.25], ['E4', 0.5], ['C5', 0.5, 'pre-'],
      ['C5', 0.5, 'pare'], ['B4', 0.5], ['A4', 0.5, 'Him'], ['G4', 0.5], ['G4', 0.75, 'room,'], ['F4', 0.25], ['E4', 0.5], ['E4', 0.5, 'And'],
      ['E4', 0.5, "heav'n"], ['E4', 0.5, 'and'], ['E4', 0.5, 'na-'], ['E4', 0.25, 'ture'], ['F4', 0.25], ['G4', 1.5, 'sing,'], ['F4', 0.25, 'And'], ['E4', 0.25],
      ['D4', 0.5, "heav'n"], ['D4', 0.5, 'and'], ['D4', 0.5, 'na-'], ['D4', 0.25, 'ture'], ['E4', 0.25], ['F4', 1.5, 'sing,'], ['E4', 0.25, 'And'], ['D4', 0.25],
      ['C4', 0.5, "heav'n,"], ['C5', 1], ['A4', 0.5, 'and'], ['G4', 0.75, "heav'n"], ['F4', 0.25], ['E4', 0.5], ['F4', 0.5, 'and'], ['E4', 1, 'na-'], ['D4', 1, 'ture'], ['C4', 2, 'sing.'],
    ],
  ),
  song(
    {
      id: 'the-first-noel',
      title: 'The First Noel',
      origin: 'English carol, traditional; printed by 1823',
      key: 'C major',
      tempo: 100,
      timeSignature: '3/4',
      difficulty: 'Medium',
      description: 'Long and unhurried, and it only spans one octave. The same climbing phrase comes round three times.',
      ownPage: false,
    },
    [
      ['E4', 0.5, 'The'], ['D4', 0.5],
      ['C4', 1.5, 'first'], ['D4', 0.5], ['E4', 0.5, 'No-'], ['F4', 0.5], ['G4', 2, 'el'], ['A4', 0.5, 'the'], ['B4', 0.5], ['C5', 1, 'an-'], ['B4', 1, 'gel'], ['A4', 1, 'did'], ['G4', 2, 'say'], ['A4', 0.5, 'Was'], ['B4', 0.5, 'to'],
      ['C5', 1, 'cer-'], ['B4', 1, 'tain'], ['A4', 1, 'poor'], ['G4', 1, 'shep-'], ['A4', 1, 'herds'], ['B4', 1, 'in'], ['C5', 1, 'fields'], ['G4', 1, 'as'], ['F4', 1, 'they'], ['E4', 2, 'lay;'], ['E4', 0.5, 'In'], ['D4', 0.5],
      ['C4', 1.5, 'fields'], ['D4', 0.5], ['E4', 0.5, 'where'], ['F4', 0.5], ['G4', 2, 'they'], ['A4', 0.5, 'lay'], ['B4', 0.5], ['C5', 1, 'tend-'], ['B4', 1, 'ing'], ['A4', 1, 'their'], ['G4', 2, 'sheep,'], ['A4', 0.5, 'On'], ['B4', 0.5, 'a'],
      ['C5', 1, 'cold'], ['B4', 1, 'win-'], ['A4', 1, "ter's"], ['G4', 1, 'night'], ['A4', 1], ['B4', 1, 'that'], ['C5', 1, 'was'], ['G4', 1], ['F4', 1, 'so'], ['E4', 2, 'deep.'], ['E4', 0.5, 'No-'], ['D4', 0.5],
      ['C4', 1.5, 'el,'], ['D4', 0.5], ['E4', 0.5, 'No-'], ['F4', 0.5], ['G4', 2, 'el,'], ['C5', 0.5, 'No-'], ['B4', 0.5], ['A4', 2, 'el,'], ['A4', 1, 'No-'], ['G4', 3, 'el,'],
      ['C5', 1, 'Born'], ['B4', 1, 'is'], ['A4', 1, 'the'], ['G4', 1, 'King'], ['A4', 1], ['B4', 1, 'of'], ['C5', 1, 'Is-'], ['G4', 1], ['F4', 1, 'ra-'], ['E4', 2, 'el.'],
    ],
  ),
  song(
    {
      id: 'good-king-wenceslas',
      title: 'Good King Wenceslas',
      origin: 'Tune from Piae Cantiones, 1582; words by John Mason Neale, 1853',
      key: 'C major',
      tempo: 132,
      timeSignature: '4/4',
      difficulty: 'Easy',
      description: 'A spring carol that became a winter story. Steady quarter notes, and the first two lines share a tune.',
      ownPage: false,
    },
    [
      ['C5', 1, 'Good'], ['C5', 1, 'King'], ['C5', 1, 'Wen-'], ['D5', 1, 'ces-'], ['C5', 1, 'las'], ['C5', 1, 'looked'], ['G4', 2, 'out'], ['A4', 1, 'On'], ['G4', 1, 'the'], ['A4', 1, 'Feast'], ['B4', 1, 'of'], ['C5', 2, 'Ste-'], ['C5', 2, 'phen,'],
      ['C5', 1, 'When'], ['C5', 1, 'the'], ['C5', 1, 'snow'], ['D5', 1, 'lay'], ['C5', 1, 'round'], ['C5', 1, 'a-'], ['G4', 2, 'bout,'], ['A4', 1, 'Deep'], ['G4', 1, 'and'], ['A4', 1, 'crisp'], ['B4', 1, 'and'], ['C5', 2, 'e-'], ['C5', 2, 'ven;'],
      ['G5', 1, 'Bright-'], ['F5', 1, 'ly'], ['E5', 1, 'shone'], ['D5', 1, 'the'], ['E5', 1, 'moon'], ['D5', 1, 'that'], ['C5', 2, 'night,'], ['A4', 1, 'Though'], ['G4', 1, 'the'], ['A4', 1, 'frost'], ['B4', 1, 'was'], ['C5', 2, 'cru-'], ['C5', 2, 'el,'],
      ['G4', 1, 'When'], ['G4', 1, 'a'], ['A4', 1, 'poor'], ['B4', 1, 'man'], ['C5', 1, 'came'], ['C5', 1, 'in'], ['D5', 2, 'sight,'], ['G5', 1, 'Gath-'], ['F5', 1, "'ring"], ['E5', 1, 'win-'], ['D5', 1, 'ter'], ['C5', 2, 'fu-'], ['F5', 2], ['C5', 4, 'el.'],
    ],
  ),
  song(
    {
      id: 'angels-we-have-heard-on-high',
      title: 'Angels We Have Heard on High',
      origin: 'French carol, traditional; English words by James Chadwick, 1862',
      key: 'C major',
      tempo: 120,
      timeSignature: '4/4',
      difficulty: 'Hard',
      description: 'The long “Gloria” is one falling pattern, played three times, each a step lower.',
      ownPage: false,
    },
    [
      ['E5', 1, 'An-'], ['E5', 1, 'gels'], ['E5', 1, 'we'], ['G5', 1, 'have'], ['G5', 1.5, 'heard'], ['F5', 0.5, 'on'], ['E5', 2, 'high,'], ['E5', 1, 'Sweet-'], ['D5', 1, 'ly'], ['E5', 1, 'sing-'], ['G5', 1, 'ing'], ['E5', 1.5, "o'er"], ['D5', 0.5, 'the'], ['C5', 2, 'plains,'],
      ['E5', 1, 'And'], ['E5', 1, 'the'], ['E5', 1, 'moun-'], ['G5', 1, 'tains'], ['G5', 1.5, 'in'], ['F5', 0.5, 're-'], ['E5', 2, 'ply'], ['E5', 1, 'Ech-'], ['D5', 1, 'o-'], ['E5', 1, 'ing'], ['G5', 1, 'their'], ['E5', 1.5, 'joy-'], ['D5', 0.5, 'ous'], ['C5', 2, 'strains.'],
      ['G5', 2, 'Glo-'], ['A5', 0.5], ['G5', 0.5], ['F5', 0.5], ['E5', 0.5], ['F5', 2], ['G5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5], ['E5', 2], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5], ['D5', 1.5], ['G4', 0.5, 'ri-'], ['G4', 2, 'a,'],
      ['C5', 1, 'in'], ['D5', 1, 'ex-'], ['E5', 1, 'cel-'], ['F5', 1, 'sis'], ['E5', 2, 'De-'], ['D5', 2, 'o!'],
      ['G5', 2, 'Glo-'], ['A5', 0.5], ['G5', 0.5], ['F5', 0.5], ['E5', 0.5], ['F5', 2], ['G5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5], ['E5', 2], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5], ['D5', 1.5], ['G4', 0.5, 'ri-'], ['G4', 2, 'a,'],
      ['C5', 1, 'in'], ['D5', 1, 'ex-'], ['E5', 1, 'cel-'], ['F5', 1, 'sis'], ['E5', 2, 'De-'], ['D5', 2], ['C5', 4, 'o!'],
    ],
  ),
  song(
    {
      id: 'away-in-a-manger',
      title: 'Away in a Manger',
      origin: 'Tune by James R. Murray, 1887; words anonymous, 1880s',
      key: 'C major',
      tempo: 96,
      timeSignature: '3/4',
      difficulty: 'Easy',
      description: 'A slow waltz that keeps drifting downwards. Let every note ring into the next.',
      ownPage: false,
    },
    [
      ['G5', 1, 'A-'],
      ['G5', 1.5, 'way'], ['F5', 0.5, 'in'], ['E5', 1, 'a'], ['E5', 1.5, 'man-'], ['D5', 0.5, 'ger,'], ['C5', 1, 'No'], ['C5', 1, 'crib'], ['B4', 1, 'for'], ['A4', 1, 'a'], ['G4', 2, 'bed,'], ['G4', 1, 'The'],
      ['G4', 1.5, 'lit-'], ['A4', 0.5, 'tle'], ['G4', 1, 'Lord'], ['G4', 1, 'Je-'], ['D5', 1, 'sus'], ['B4', 1, 'Laid'], ['A4', 1, 'down'], ['G4', 1, 'His'], ['C5', 1, 'sweet'], ['E5', 2, 'head.'], ['G5', 1, 'The'],
      ['G5', 1.5, 'stars'], ['F5', 0.5, 'in'], ['E5', 1, 'the'], ['E5', 1.5, 'sky'], ['D5', 0.5], ['C5', 1, 'Looked'], ['C5', 1, 'down'], ['B4', 1, 'where'], ['A4', 1, 'He'], ['G4', 2, 'lay,'], ['G4', 1, 'The'],
      ['F5', 1.5, 'lit-'], ['E5', 0.5, 'tle'], ['D5', 1, 'Lord'], ['E5', 1, 'Je-'], ['D5', 1, 'sus'], ['C5', 1, 'A-'], ['D5', 1, 'sleep'], ['A4', 1, 'on'], ['B4', 1, 'the'], ['C5', 2, 'hay.'],
    ],
  ),
  song(
    {
      id: 'god-rest-ye-merry-gentlemen',
      title: 'God Rest Ye Merry, Gentlemen',
      origin: 'English carol, traditional; words printed about 1760',
      key: 'A minor',
      tempo: 144,
      timeSignature: '4/4',
      difficulty: 'Medium',
      description: 'A minor-key carol with a brisk walking beat. After the opening leap it mostly moves by step.',
      ownPage: false,
    },
    [
      ['A4', 1, 'God'],
      ['A4', 1, 'rest'], ['E5', 1, 'ye'], ['E5', 1, 'mer-'], ['D5', 1, 'ry,'], ['C5', 1, 'gen-'], ['B4', 1, 'tle-'], ['A4', 1, 'men,'], ['G4', 1, 'Let'], ['A4', 1, 'no-'], ['B4', 1, 'thing'], ['C5', 1, 'you'], ['D5', 1, 'dis-'], ['E5', 3, 'may,'], ['A4', 1, 'Re-'],
      ['A4', 1, 'mem-'], ['E5', 1, 'ber'], ['E5', 1, 'Christ'], ['D5', 1, 'our'], ['C5', 1, 'Sav-'], ['B4', 1], ['A4', 1, 'ior'], ['G4', 1, 'Was'], ['A4', 1, 'born'], ['B4', 1, 'on'], ['C5', 1, 'Christ-'], ['D5', 1, 'mas'], ['E5', 2, 'Day,'], ['REST', 1], ['E5', 1, 'To'],
      ['F5', 1, 'save'], ['D5', 1, 'us'], ['E5', 1, 'all'], ['F5', 1, 'from'], ['G5', 1, 'Sa-'], ['A5', 1, "tan's"], ['E5', 1, "pow'r"], ['D5', 1, 'When'], ['C5', 1, 'we'], ['A4', 1, 'were'], ['B4', 1, 'gone'], ['C5', 1, 'a-'], ['D5', 2, 'stray.'], ['C5', 1, 'O'], ['D5', 1],
      ['E5', 2, 'ti-'], ['F5', 1, 'dings'], ['E5', 1, 'of'], ['E5', 1, 'com-'], ['D5', 1], ['C5', 1, 'fort'], ['B4', 1, 'and'], ['A4', 2, 'joy,'], ['C5', 0.5, 'com-'], ['B4', 0.5, 'fort'], ['A4', 1, 'and'], ['D5', 2, 'joy,'], ['C5', 1, 'O'], ['D5', 1],
      ['E5', 1, 'ti-'], ['F5', 1], ['G5', 1, 'dings'], ['A5', 1, 'of'], ['E5', 1, 'com-'], ['D5', 1], ['C5', 1, 'fort'], ['B4', 1, 'and'], ['A4', 3, 'joy.'],
    ],
  ),
];

export const playableCount = (s: Song): number => s.notes.filter((n) => n.note !== REST).length;

export const findSong = (id: string | null | undefined): Song | undefined =>
  id ? SONGS.find((s) => s.id === id) : undefined;
