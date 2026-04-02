import {
  IsBoolean,
  IsString,
  NotEquals,
  ValidateIf,
} from 'class-validator';

export class UpdateTaskDto {
  @ValidateIf((_, value) => value !== undefined)
  @NotEquals(null)
  @IsString()
  title: string;

  @ValidateIf((_, value) => value !== undefined)
  @NotEquals(null)
  @IsBoolean()
  done: boolean;
}
