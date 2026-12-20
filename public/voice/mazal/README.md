# Dean voice pack: Mazal (ElevenLabs)

Voice: Mazal clone, voice_id W29QHViz0z1J0VYOvzlS. Model eleven_v3, language he. 63 static MP3s, no API key, no ChatGPT account sync needed.

## Contents
- manifest.json: every clip with key, group, the exact original on-screen line (with nikud) used as the lookup key in the game today, spoken text, file, duration.
- voice/*.mp3

Groups:
- instruction (31): improved versions of the 31 custom mini-game lines in public/voicepack.js (instruction_01 to instruction_31).
- hint_previously_silent (10): the 10 hint lines from guide() in public/league.js that had no audio (hint_01 to hint_10).
- letter_sound (22): one clip per Hebrew letter, alef to tav (key letter_<letter>). Final forms: kaf sofit to kaf, mem sofit to mem, nun sofit to nun, pe sofit to pe, tsadi sofit to tsadi.

## Integration
1. Copy voice/*.mp3 into public/voice/mazal/ (or voice/mazal/ on GitHub Pages).
2. Build a lookup from original_line to file for instructions and hints. When the game speaks a line, if Mazal has a clip for it, play that clip; otherwise fall back to the built-in clip.
3. Hints: in say()/hint(), look up state.note (the guide() text) and play the matching hint clip.
4. Letters: in playLetter(), on a wrong letter play letter_<expected letter> (map final forms to base letters) instead of the generic tip.
5. Play all clips at the same playbackRate (1.0).
6. Remove the dependency on /api/voice and the ChatGPT sign-in for voice. The parent voice panel can stay as an optional override, but the default voice is Mazal, built in.
7. iOS Safari: start audio from a user gesture.
