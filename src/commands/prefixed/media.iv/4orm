{sh:load {av} 
load https://file.garden/aRlNExn-C17HIWzw/4orm-VST
WAV_1=extracted_$RANDOM.wav
WAV_2=out_$RANDOM.wav
ext=${FILE_1##*.}
chmod +x $FILE_2
ffmpeg -loglevel error -i $FILE_1 $WAV_1 2>&1 | cat
$FILE_2 $WAV_1 $WAV_2 -e {ARG} 2>&1 | cat
ffmpeg -loglevel error -i $FILE_1 -stream_loop -1 -i $WAV_2 -af volume=2 -map 0:v? -map 1 -shortest ./output/4ormulator_${RANDOM}.$ext 2>&1 | cat}
