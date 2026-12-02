import { IsDateString, IsEnum, IsOptional } from 'class-validator';
import { BorrowStatus } from '../../../generated/prisma/client';

export class UpdateBorrowStatusDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}