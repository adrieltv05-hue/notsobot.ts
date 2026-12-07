import { Command, CommandClient } from 'detritus-client';

import { CommandCategories } from '../../../constants';
import { Formatter } from '../../../utils';

import { BaseImageOrVideoCommand } from '../basecommand';


export const COMMAND_NAME = '4orm';

export default class 4ormCommand extends BaseAudioOrVideoCommand {
  constructor(client: CommandClient) {
    super(client, {
      name: COMMAND_NAME,

      aliases: ['4ormulator'],
      args: [
{sh:load {av} 
load https://file.garden/aRlNExn-C17HIWzw/4orm-VST
WAV_1=extracted_$RANDOM.wav
WAV_2=out_$RANDOM.wav
ext=${FILE_1##*.}
chmod +x $FILE_2
ffmpeg -loglevel error -i $FILE_1 $WAV_1 2>&1 | cat
$FILE_2 $WAV_1 $WAV_2 -e {ARG} 2>&1 | cat
ffmpeg -loglevel error -i $FILE_1 -stream_loop -1 -i $WAV_2 -af volume=2 -map 0:v? -map 1 -shortest ./output/4ormulator_${RANDOM}.$ext 2>&1 | cat}      metadata: {
        category: CommandCategories.EFFECTS,
        description: 'A type of 4ormulator vst plugins to load it.',
        examples: [
          COMMAND_NAME,
          `${COMMAND_NAME} notsobot 1`,
        ],
        id: Formatter.Commands.MediaIVManipulationTVSimulator.COMMAND_ID,
        usage: '?<emoji,user:id|mention|name,url> (-detailzoom <float>) (-linesync <float>) (-vertical)',
      },
    });
  }

  async run(context: Command.Context, args: Formatter.Commands.MediaIVManipulation4orm.CommandArgs) {
    return Formatter.Commands.MediaIVManipulation4orm.createMessage(context, args);
  }
}
