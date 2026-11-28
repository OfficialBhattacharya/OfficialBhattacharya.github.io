/*
 * MUSIC: the only file you need to edit for the Music app.
 *
 * 1. Background: put your image in src/assets/music/ and set `background` to its path,
 *    e.g. 'src/assets/music/background.jpg'. Leave it '' to keep the warm placeholder.
 * 2. Playlists: paste each Spotify link into `spotify`. Any share link works:
 *      https://open.spotify.com/playlist/37i9dQZF1DX0XUfTFmNBRM?si=...
 *      https://open.spotify.com/album/...   /track/...   or spotify:playlist:...
 *    For YouTube / YouTube Music, paste the playlist link into `youtube` instead.
 *    The playlist must be public or unlisted.
 *    `cover` is optional (a path or image URL); without it a coloured tile is shown.
 *    Add or remove playlists freely; each one becomes a chip and a row on the shelf.
 * 3. Notes: short lines that rotate in the card (trivia, why you love a song, anything).
 */
window.MUSIC = {
    title: 'গান',
    subtitle: 'gaan · the songs I keep coming back to',
    background: '',

    noteLabel: 'Listening notes',
    notes: [
        'গান (gaan) is simply the Bengali word for song.',
        'Bheegi Bheegi: Bangladeshi rock star James sings a Pritam tune that re-creates "Prithibi ta naki" by Kolkata\'s Moheener Ghoraguli.',
        'Woh Lamhe began as "Lamhey" by the Pakistani band Jal, and there was a dispute over it before everyone made peace.',
        'E Hawa: Meghdol did not write it for the film Hawa, made by their own vocalist Mejbaur Rahman Sumon, but it ended up promoting it.',
        'Behula: Shunno retell the Manasamangal tale of a wife who wins back her husband from death by snakebite.',
        'Choo Lo was online as an independent single years before it landed on The Local Train\'s 2015 debut, Aalas Ka Pedh (the tree of laziness).',
        'Aaro Ekbar opens the 2002 debut of Fossils, an album that brought a hard rock sound many listeners had not heard in Bangla.',
        'Jiyein Kyun was not Papon\'s first Hindi film song, but he says it is the one that changed everything for him.'
    ],

    playlists: [
        { name: 'Ahhhh!',     blurb: '30 Bengali and Hindi songs, from YouTube Music', youtube: 'https://music.youtube.com/playlist?list=PLpn-KqKQAr4OxhsSWBSLLjoebDrLKZafY', cover: '' },
        { name: 'Retro',      blurb: 'Old Bengali and Hindi classics',  spotify: '', cover: '' },
        { name: 'Indie',      blurb: 'New voices from the Indian indie scene', spotify: '', cover: '' },
        { name: 'Late night', blurb: 'Slow songs for after midnight',    spotify: '', cover: '' }
    ]
};
