import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [],
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss'
})
export class EmptyStateComponent implements OnInit {
  @Input() type: 'generic' | 'about' | 'products' | 'categories' | 'aboutAdmin' = 'generic';

  public title: string = '';
  public message: string = '';

  private readonly stateConfigs = {
    generic: {
      title: 'İçerik Bulunamadı',
      message: 'Gösterilecek herhangi bir veri bulunmuyor.'
    },
    about: {
      title: 'İçerik Bulunamadı',
      message: 'Henüz bir Hakkımızda içeriği eklenmemiş.'
    },
    products: {
      title: 'Ürün Bulunamadı',
      message: 'Sistemde kayıtlı herhangi bir ürün bulunamadı.'
    },
    categories: {
      title: 'Kategori Bulunamadı',
      message: 'Henüz bir kategori tanımlanmamış.'
    },
    aboutAdmin: {
      title: 'İçerik Bulunamadı',
      message: 'Henüz eklenmiş bir içerik bulunmuyor.'
    }
  };

  public ngOnInit(): void {
    const config = this.stateConfigs[this.type] || this.stateConfigs.generic;
    this.title = config.title;
    this.message = config.message;
  }
}