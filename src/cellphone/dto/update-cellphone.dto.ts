import { PartialType } from '@nestjs/mapped-types';
import { CreateCellphoneDto } from './create-cellphone.dto.js';

export class UpdateCellphoneDto extends PartialType(CreateCellphoneDto) {}
