export const songs = [
  {
    id: 'after-rain',
    title: 'After Rain',
    artist: 'Luna Mar',
    album: 'Waterline Letters',
    duration: 232,
    mood: 'A piano-led drift with soft percussion, built for quiet repeats and half-lit rooms.',
    palette: {
      from: '#b9e7de',
      via: '#f5d3da',
      to: '#b9c7f5',
      ink: '#3f6f78',
    },
    dedications: [
      { id: 'after-rain-1', name: 'Sofia', startTime: 22, endTime: 39 },
      { id: 'after-rain-2', name: 'Mateo', startTime: 88, endTime: 111 },
      { id: 'after-rain-3', name: 'Elena', startTime: 166, endTime: 187 },
    ],
  },
  {
    id: 'violet-window',
    title: 'Violet Window',
    artist: 'North Pool',
    album: 'Room For Echoes',
    duration: 205,
    mood: 'Muted synths and small vocal fragments folding into a pastel dusk rhythm.',
    palette: {
      from: '#e8c2ee',
      via: '#bfd8ff',
      to: '#ffe2bf',
      ink: '#72548a',
    },
    dedications: [
      { id: 'violet-window-1', name: 'Nora', startTime: 41, endTime: 63 },
      { id: 'violet-window-2', name: 'Lucia', startTime: 119, endTime: 141 },
    ],
  },
  {
    id: 'paper-boats',
    title: 'Paper Boats',
    artist: 'Mica Sol',
    album: 'Harbor Sleep',
    duration: 258,
    mood: 'Guitar harmonics, warm bass, and a chorus that feels handwritten.',
    palette: {
      from: '#ffe1b8',
      via: '#cfeec8',
      to: '#bfe7ff',
      ink: '#80683f',
    },
    dedications: [
      { id: 'paper-boats-1', name: 'Ana', startTime: 15, endTime: 31 },
      { id: 'paper-boats-2', name: 'Sofia', startTime: 74, endTime: 98 },
      { id: 'paper-boats-3', name: 'Diego', startTime: 199, endTime: 226 },
    ],
  },
  {
    id: 'small-moon',
    title: 'Small Moon',
    artist: 'The Quiet Maps',
    album: 'Night Bloom',
    duration: 221,
    mood: 'A slow indie pulse with airy pads and a final minute made for dedications.',
    palette: {
      from: '#d6d3ff',
      via: '#f8cdda',
      to: '#c8efe4',
      ink: '#5d5a91',
    },
    dedications: [
      { id: 'small-moon-1', name: 'Valen', startTime: 55, endTime: 80 },
      { id: 'small-moon-2', name: 'Mara', startTime: 147, endTime: 166 },
    ],
  },
]

export function getSongById(songId) {
  return songs.find((song) => song.id === songId)
}
