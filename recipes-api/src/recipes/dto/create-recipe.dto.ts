import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateRecipeDto {
  @IsString() @IsNotEmpty() @MaxLength(120)
  title!: string;

  @IsString() @IsOptional() @MaxLength(1000)
  description?: string;
}
