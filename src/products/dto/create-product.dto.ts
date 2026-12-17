import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'Product name must be string' })
  @IsNotEmpty({ message: 'Product not be empty' })
  name: string;

  @IsNumber({}, { message: 'Product price must be a number' })
  @Min(1, { message: 'Product price minimum 1 taka' })
  price: number;

  @IsString()
  @IsOptional()
  description?: string;
}
