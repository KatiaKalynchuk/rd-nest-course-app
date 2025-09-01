import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({
    example:
      "You'd better pay up, or the invisible hand of the market will smack you so hard you won't sit down for a week.",
  })
  @IsString()
  @IsNotEmpty()
  text: string;
}
