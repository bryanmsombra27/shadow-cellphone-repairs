import { PartialType } from '@nestjs/mapped-types';
import { CreateCellphonePartDto } from './create-cellphone-part.dto.js';

export class UpdateCellphonePartDto extends PartialType(CreateCellphonePartDto) {}
