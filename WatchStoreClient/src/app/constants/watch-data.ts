import { IWatch } from '../models/watch.model';

export const MOCK_WATCHES: IWatch[] = [
  {
    id: 1,
    brand: 'Rolex',
    model: 'Submariner Date',
    price: 450000,
    imageUrl:
      'https://content.rolex.com/dam/2022-11/upright-bba-with-shadow/m126610ln-0001.png',
    stock: 3,
    description:
      'İkonik dalgıç saati olan Submariner, sağlamlığı ve şıklığı bir arada sunan eşsiz bir mühendislik harikasıdır.',
    categoryId: 1,
    caseDiameter: '41mm',
    movement: 'Automatic',
    waterResistance: '300m',
    caseMaterial: 'Paslanmaz Çelik',
    strapType: 'Çelik',
    dialColor: 'Siyah'
  }
];