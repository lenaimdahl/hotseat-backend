import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type LobbyDocument = HydratedDocument<Lobby>;

@Schema()
export class Lobby {
  @Prop()
  lobbyCode: string;

  @Prop()
  users: [
    {
      userId: { type: string; required: true };
      username: { type: string; required: true };
      points: { type: number; default: 0 };
    },
  ];

  @Prop()
  createdAt: { type: Date };
}

export const LobbySchema = SchemaFactory.createForClass(Lobby);
