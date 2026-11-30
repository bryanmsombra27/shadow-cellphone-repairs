import { PartialType } from '@nestjs/mapped-types';
import { CreateProblemnameDto } from './create-problemname.dto.js';

export class UpdateProblemnameDto extends PartialType(CreateProblemnameDto) {}
