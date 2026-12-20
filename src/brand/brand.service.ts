import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateBrandDto } from "./dto/create-brand.dto.ts";
import { UpdateBrandDto } from "./dto/update-brand.dto.ts";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";
@Injectable()
export class BrandService {
  private readonly db = db.orm.public;
  async create(createBrandDto: CreateBrandDto) {
    const brand = await this.db.Brand.create({
      name: createBrandDto.name,
    });
    if (!brand) throw new BadRequestException("No fue posible crear la marca");

    return {
      message: "Marca creada con exito",
      brand,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const brand = this.db.Brand;
    console.log(search, "BUSQUEDA DE MARCA");

    if (limit > 0) {
      brand.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      brand.offset(+offset);
    }

    const brands =
      search != "" ? await this.handleSearch(search) : await brand.all();
    const { total } =
      search != ""
        ? await this.handleSearchCounter(search)
        : await brand.aggregate((m) => ({ total: m.count() }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      brands,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }

  async findOne(id: string) {
    const brand = await this.db.Brand.where({ id }).first();

    if (!brand) throw new NotFoundException("No se encontro la marca");

    return brand;
  }

  async update(id: string, updateBrandDto: UpdateBrandDto) {
    const brand = await this.findOne(id);

    const updatebrand = await this.db.Brand.where({ id }).update({
      name: updateBrandDto.name ?? brand.name,
    });

    return {
      message: "marca actualizada con exito!",
      brand: updatebrand,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const brand = await this.db.Brand.where({ id }).delete();

    return {
      message: "marca eliminada con exito!",
      brand,
    };
  }

  private handleSearch(search: string) {
    if (search != "") {
      const q = websearchToTsquery(search);
      return this.db.Brand.where((mod) => mod.name.fullTextMatches(q))
        .all()
        .toArray();
    }
  }

  private handleSearchCounter(search: string) {
    const q = websearchToTsquery(search);
    return this.db.Brand.where((mod) => mod.name.fullTextMatches(q)).aggregate(
      (b) => ({ total: b.count() }),
    );
  }
}
