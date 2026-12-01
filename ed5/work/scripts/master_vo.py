# Edition 5 voiceover master (client: pristine, 44.1 kHz, deeper bass, no background noise, clear and audible).
# Chain: rumble high-pass 75 Hz -> spectral denoise (tracks the noise floor) -> de-esser -> EQ (bass shelf +4 dB at
# 110 Hz for depth, -2.5 dB at 300 Hz to clear mud, +2.5 dB at 3.8 kHz presence, +1.5 dB air at 10 kHz) -> gentle
# compression (3:1 above -22 dB) -> two-pass loudness to -16 LUFS / -1.5 dBTP -> 44.1 kHz 24-bit WAV (+ MP3 to listen).
import json, subprocess, sys
W = '/home/user/gcp/ed5/work'; SRC = sys.argv[1] if len(sys.argv) > 1 else f'{W}/vo_edit.wav'; OUT = '/home/user/gcp/ed5/src/vo.wav'
CHAIN = ("highpass=f=75:poles=2,afftdn=nr=12:nf=-58:tn=1,deesser=i=0.35:m=0.5:f=0.5,"
         "bass=g=4:f=110:w=0.7,equalizer=f=300:t=q:w=1.2:g=-2.5,equalizer=f=3800:t=q:w=0.9:g=2.5,treble=g=1.5:f=10000:w=0.6,"
         "acompressor=threshold=-22dB:ratio=3:attack=8:release=150:makeup=3")
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', SRC, '-af', CHAIN + ',loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json', '-f', 'null', '-'], capture_output=True, text=True)
m = json.loads(r.stderr[r.stderr.rindex('{'):r.stderr.rindex('}') + 1])
LN = f"loudnorm=I=-16:TP=-1.5:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', SRC, '-af', CHAIN + ',' + LN + ',aresample=44100:resampler=soxr', '-ar', '44100', '-ac', '1', '-c:a', 'pcm_s24le', OUT], check=True)
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', OUT, '-c:a', 'libmp3lame', '-b:a', '320k', '-ar', '44100', OUT.replace('.wav', '.mp3')], check=True)
print('wrote', OUT, 'and mp3; measured before loudnorm', m['input_i'], 'LUFS')
