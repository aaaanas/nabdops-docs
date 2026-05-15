import { IsString, MaxLength } from "class-validator";

export class WhatsappMessageDto {
  @IsString()
  customerSegment!: string;

  @IsString()
  @MaxLength(500)
  offer!: string;
}
