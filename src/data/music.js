/*
 * MUSIC: the only file you need to edit for the Music app.
 *
 * 1. Background: put your image in src/assets/music/ and set `background` to its path,
 *    e.g. 'src/assets/music/background.jpg'. Leave it '' to keep the warm placeholder.
 * 2. Playlists: paste each Spotify link into `spotify`. Any share link works:
 *      https://open.spotify.com/playlist/37i9dQZF1DX0XUfTFmNBRM?si=...
 *      https://open.spotify.com/album/...   /track/...   or spotify:playlist:...
 *    For YouTube / YouTube Music, paste the playlist link into `youtube` instead.
 *    The playlist must be public or unlisted. If many of its tracks refuse to play here,
 *    list the ids of the ones that do in `videos`; the full playlist is then linked below.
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
        { name: 'Ahhhh!',     blurb: 'Bengali and Hindi songs from my playlist', youtube: 'https://music.youtube.com/playlist?list=PLpn-KqKQAr4OxhsSWBSLLjoebDrLKZafY', cover: '',
          videos: ['rJpp0EwcRzM', 'jGB-16XbpmA', 'Y1z069Ci5aE', 'KUA08V_QWmc', 'nl059sVt18I', 'RsXGfEStlHA', 'Mj_TWqFJD8c', 'O3SyEDO0K9U', 'O21du1O7BcQ', '_9MvKIQNVaU', '9Q9YSl1TUss', 'TD8opc2l8Ko', '438r27lU358', '9_24VakOCNY', 'cNQruJlqypk', '9DjeWYS52kY', 'r3iHywmM8Ao', 'Eazy9PaskJY', 'hxHFEeK8594', 'e52Ysc_bl_s', 'sFMRqxCexDk', 'fUcSXCikQYo', 'tdXU9ZhVmq8', 'n8lq7tF40jk'] },
        { name: 'Travel songs', blurb: 'From my playlist Chalo Chal Chalein', youtube: 'https://music.youtube.com/playlist?list=PLpn-KqKQAr4OlrfZEEKtXLwIkTgLTW617', cover: '',
          videos: ['MKk1u5RMTn4', 'Jw4wLVnFJ-E', '-GRqHkV9Bls', 'cmMiyZaSELo', 'yUu26tcUri0', 'JbDktrsnH40', 'mYSOyDXJ6uM', 'NgEQL8UOAG4', 'LZ_YUOr-tYw', 'iopw1-Rh_YI', 'bw7bVpI5VcM', 'cAu4H8olnrs', 'CtrYZKP7Wdk', 'jsuY96Ca4R0', 'YHd3rYyP9Yk', '6MoZcTcERB8', 'd7kztMCbaB8', 'lbCRtrrMvSw', 'ewvddSUEONQ', 'Qwm6BSGrOq0', 'Je-at465MXA', 'dPuvXj71KLo', 'ltYjI3oN6zc', 'YALvuUpY_b0', 'yUDlxXTAun4', '2NKkqG623IQ', 'Nxt4G_JPi5Y', '5pnYFEdsqKc'] },
        { name: 'Indie',      blurb: 'From my playlist Unwritten Letters to Self', youtube: 'https://music.youtube.com/playlist?list=PLpn-KqKQAr4OIf3oC1S50PR9cj4oqtY9q', cover: '',
          videos: ['TgmqAxeX1C0', 'mx1V0f9YLrE', 'Ivoa6EtFVPw', 'p1yoQ83TG1k', 'lMml8SOr19E', 'BUm_hFMlsgg', 'uYFutW8vPgY', 'p1J4Ew8kl-w', 'wldn9QS-N2c', 'ZXtsN7G28Xw', 'rvnyVvSRAxs', 'X4rEsj4z7MY', 'kL2UG7bNoGA', 'KUA08V_QWmc', 'nl059sVt18I', 'lXYY6U4ypxc', 'O3SyEDO0K9U', 'Mj_TWqFJD8c', 'DL83fi2YD2s', 's2Rd-5u2258', 'VSB0OcWtcSQ', 'TD8opc2l8Ko', '9Q9YSl1TUss', 'wfDL1nx2XPY', 'dt4I2NJBi9M'] },
        { name: 'Late night', blurb: 'Sing-along songs, mostly Hindi', youtube: 'https://music.youtube.com/playlist?list=PLGjFhzscOynI', cover: '',
          // Most uploaders in this list block playback on other sites, so only these play here
          videos: ['se9DDAwwGQY', '7KhG5uAZKTw', 'kDgBQFbwX2Y', 'GtNrQy90Ih4', 'Iqu_W5W4YO4', 'RJD1fQ15I9Y', 'hvoC2UDJFns', 'Goe3qkTPtFQ', 'wNCJvvjo_3I', 'wqQ6BF50AT4', 'x5fYTPvrz4g', 'jVfDUvjvUSM', 'zRzD3-a9_qc', 'mYSOyDXJ6uM', 'qLCLvzTGFVM', '3fHXyJ2PS68', 'DOP1YenwjGI', 'tMdpnv9srvg'] }
    ]
};
