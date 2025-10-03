import { IsString, MinLength } from 'class-validator';
export class CreateLocationDto { @IsString() @MinLength(5) place_id: string; }
