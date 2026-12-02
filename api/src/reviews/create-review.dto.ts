import {
  IsInt,
  IsString,
  Min,
  Max,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateReviewDto {
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  @MinLength(2)
  @MaxLength(1000)
  comment: string;
}