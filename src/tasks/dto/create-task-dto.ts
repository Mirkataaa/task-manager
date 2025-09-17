import { IsNotEmpty } from 'class-validator';

// TODO: Change with ZOD later
export class CreateTaskDto {
  @IsNotEmpty()
  title: string;

  @IsNotEmpty()
  description: string;
}
