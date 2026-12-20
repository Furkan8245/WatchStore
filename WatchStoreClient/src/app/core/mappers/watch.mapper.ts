import { IWatch } from '../../models/watch.model';
import { IWatchCreateDto } from '../../models/dtos/watch-create.dto';
import { IWatchUpdateDto } from '../../models/dtos/watch-update.dto';

export class WatchMapper {
  public static toFormValue(data: Partial<IWatch>) {
    return {
      brandId: this.parseNullableNumber(data.brandId),
      brand: data.brand ?? '',
      model: data.model ?? '',
      price: data.price ?? 0,
      originalPrice: data.originalPrice ?? null,
      discountRate: data.discountRate ?? null,
      imageUrl: data.imageUrl ?? '',
      description: data.description ?? '',
      stock: data.stock ?? 0,
      categoryId: data.categoryId ?? null,
      watchStyleId: data.watchStyleId ?? null,
      gender: data.gender ?? '',
      strapMaterial: data.strapMaterial ?? '',
      glassType: data.glassType ?? '',
      movementType: data.movementType ?? '',
      waterResistance: data.waterResistance ?? '',
      caseDiameter: this.parseNullableNumber(data.caseDiameter),
      caseColor: data.caseColor ?? '',
      isBestSeller: Boolean(data.isBestSeller),
      features: Array.isArray(data.features) ? data.features : []
    };
  }

  public static toDto(rawFormValue: Record<string, any>): IWatchCreateDto | IWatchUpdateDto {
    return {
      brandId: this.parseNullableNumber(rawFormValue['brandId']),
      brand: rawFormValue['brand']?.trim() ?? '',
      model: rawFormValue['model']?.trim() ?? '',
      price: Number(rawFormValue['price'] ?? 0),
      originalPrice: this.parseNullableNumber(rawFormValue['originalPrice']),
      discountRate: this.parseNullableNumber(rawFormValue['discountRate']),
      stock: Number(rawFormValue['stock'] ?? 0),
      categoryId: this.parseNullableNumber(rawFormValue['categoryId']),
      watchStyleId: this.parseNullableNumber(rawFormValue['watchStyleId']),
      imageUrl: rawFormValue['imageUrl'] ?? '',
      description: rawFormValue['description']?.trim() ?? '',
      gender: this.normalizeOptionalString(rawFormValue['gender']),
      strapMaterial: this.normalizeOptionalString(rawFormValue['strapMaterial']),
      glassType: this.normalizeOptionalString(rawFormValue['glassType']),
      movementType: this.normalizeOptionalString(rawFormValue['movementType']),
      waterResistance: this.normalizeOptionalString(rawFormValue['waterResistance']),
      caseDiameter: this.parseNullableNumber(rawFormValue['caseDiameter']),
      caseColor: this.normalizeOptionalString(rawFormValue['caseColor']),
      isBestSeller: Boolean(rawFormValue['isBestSeller']),
      features: Array.isArray(rawFormValue['features']) ? rawFormValue['features'] : []
    };
  }

  private static normalizeOptionalString(value: string | null | undefined): string | undefined {
    if (!value || value.trim() === '') {
      return undefined;
    }
    return value.trim();
  }

  private static parseNullableNumber(value: unknown): number | null {
    if (value === null || value === undefined || value === '') {
      return null;
    }
    const parsed = Number(value);
    return isNaN(parsed) ? null : parsed;
  }
}