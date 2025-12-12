import { IsString, IsNumber, Min, IsNotEmpty, IsOptional, Max, IsEmail } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(0)
  @Max(10000)
  price: number;

  @IsString()
  @IsOptional()
  @IsEmail()
  description: string;
}
