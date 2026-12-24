
const lyricsForm = document.getElementById("lyricsForm");

const artistInput = document.getElementById("artist");
const songInput = document.getElementById("song");

const lyricsContainer = document.getElementById("lyrics");
const songHeading = document.getElementById("songHeading");

const statusMessage = document.getElementById("status");
const searchBtn = document.getElementById("searchBtn");

const albumSection = document.getElementById("albumSection");
const albumArtwork = document.getElementById("albumArtwork");
const albumCaption = document.getElementById("albumCaption");


// FETCH ALBUM ARTWORK USING MUSICBRAINZ

async function fetchAlbumArtwork(artist, song) {

    try {

        // Step 1: Search for the recording

        const query = `recording:"${song}" AND artist:"${artist}"`;

        const searchURL =
            `https://musicbrainz.org/ws/2/recording/?query=${encodeURIComponent(query)}&fmt=json&limit=5`;

        const searchResponse = await fetch(searchURL);

        if (!searchResponse.ok) {
            throw new Error("MusicBrainz search failed.");
        }

        const searchData = await searchResponse.json();

        if (!searchData.recordings ||
            searchData.recordings.length === 0) {

            throw new Error("Recording not found.");
        }

        // Find the closest recording match

        const normalizedArtist = artist.toLowerCase();
        const normalizedSong = song.toLowerCase();

        const recording = searchData.recordings.find(item => {

            const title = (item.title || "").toLowerCase();

            const artistCredit = (
                item["artist-credit"] || []
            ).map(a => a.name || "").join(" ").toLowerCase();

            return (
                title === normalizedSong &&
                artistCredit.includes(normalizedArtist)
            );

        }) || searchData.recordings[0];


        // Step 2: Get recording release groups

        const recordingURL =
            `https://musicbrainz.org/ws/2/recording/${recording.id}?inc=releases+release-groups&fmt=json`;

        const recordingResponse = await fetch(recordingURL);

        if (!recordingResponse.ok) {
            throw new Error("Unable to retrieve album information.");
        }

        const recordingData = await recordingResponse.json();

        let releaseGroupId = null;
        let albumName = "Album Artwork";

        // Prefer the release group

        if (
            recordingData["release-groups"] &&
            recordingData["release-groups"].length > 0
        ) {

            const groups = recordingData["release-groups"];

            const album = groups.find(item =>
                item["primary-type"] === "Album"
            ) || groups[0];

            releaseGroupId = album.id;
            albumName = album.title;

        }

        // Step 3: If no release group, try individual releases

        if (!releaseGroupId) {

            const releases = recordingData.releases || [];

            if (releases.length > 0) {

                for (const release of releases) {

                    const coverURL =
                        `https://coverartarchive.org/release/${release.id}/front-500`;

                    const imageResponse = await fetch(coverURL, {
                        method: "HEAD"
                    });

                    if (imageResponse.ok) {

                        return {
                            artwork: coverURL,
                            album: release.title
                        };

                    }

                }

            }

            throw new Error("Album artwork not available.");
        }

        // Step 4: Get artwork from Cover Art Archive

        const coverURL =
            `https://coverartarchive.org/release-group/${releaseGroupId}/front-500`;

        const coverResponse = await fetch(coverURL, {
            method: "HEAD"
        });

        if (!coverResponse.ok) {
            throw new Error("Cover artwork not available.");
        }

        return {
            artwork: coverURL,
            album: albumName
        };

    }

    catch (error) {

        console.log("Artwork error:", error);

        return null;

    }

}


// SEARCH FORM

lyricsForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const artist = artistInput.value.trim();
    const song = songInput.value.trim();

    if (!artist || !song) {

        statusMessage.textContent =
            "Please enter artist and song title.";

        return;

    }

    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";

    statusMessage.textContent = "Finding your song...";

    songHeading.textContent = "Searching...";

    lyricsContainer.textContent = "";

    albumSection.style.display = "none";

    albumArtwork.removeAttribute("src");


    try {

        // FETCH LYRICS

        const lyricsURL =
            `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(song)}`;

        const lyricsResponse = await fetch(lyricsURL);

        const lyricsData = await lyricsResponse.json();

        if (!lyricsResponse.ok || !lyricsData.lyrics) {

            throw new Error("Lyrics not found. Please check your search.");

        }


        // DISPLAY SONG TITLE

        songHeading.textContent = `${song} - ${artist}`;


        // DISPLAY LYRICS

        const lyricsText = document.createElement("pre");

        lyricsText.textContent = lyricsData.lyrics;

        lyricsContainer.replaceChildren(lyricsText);


        // FETCH ALBUM ARTWORK

        statusMessage.textContent =
            "Lyrics found! Loading album artwork...";

        const albumData = await fetchAlbumArtwork(artist, song);


        if (albumData) {

            albumArtwork.onload = () => {
                albumSection.style.display = "block";
            };

            albumArtwork.onerror = () => {
                albumSection.style.display = "none";
                albumArtwork.removeAttribute("src");
            };

            albumArtwork.src = albumData.artwork;

            albumCaption.textContent = albumData.album;

        } else {

            albumSection.style.display = "none";

        }


        statusMessage.textContent =
            "Song found successfully! ♫";

    }

    catch (error) {

        songHeading.textContent = "Song Not Found";

        lyricsContainer.textContent = error.message;

        statusMessage.textContent =
            "Please try another song.";

        albumSection.style.display = "none";

    }

    finally {

        searchBtn.disabled = false;

        searchBtn.textContent = "Search Lyrics ♫";

    }

});
