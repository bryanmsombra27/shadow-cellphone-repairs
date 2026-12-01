import { PartialType } from '@nestjs/mapped-types';
import { CreateCellphoneorderDto } from './create-cellphoneorder.dto.js';

export class UpdateCellphoneorderDto extends PartialType(CreateCellphoneorderDto) {}
