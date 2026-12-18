import { Controller, Get, Inject, Param, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { CatalogService } from './catalog.service.js';

@ApiTags('catalog')
@Controller('catalog')
export class CatalogController {
  constructor(@Inject(CatalogService) private readonly catalog: CatalogService) {}

  @Get('categories')
  categories() {
    return this.catalog.categories();
  }

  @Get('products')
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'currency', required: false, example: 'SYP' })
  products(@Query('category') category?: string, @Query('currency') currency?: string) {
    return this.catalog.products({ category, currency });
  }

  @Get('products/:slug')
  @ApiQuery({ name: 'currency', required: false })
  product(@Param('slug') slug: string, @Query('currency') currency?: string) {
    return this.catalog.product(slug, currency);
  }
}
