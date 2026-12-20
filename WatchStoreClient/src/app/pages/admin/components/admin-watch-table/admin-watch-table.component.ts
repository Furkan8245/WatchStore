import { Component, Output, EventEmitter, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IWatch } from '../../../../models/watch.model';
import { AppImageComponent } from '../../../../components/common/app-image/app-image.component';

interface IStockMutation {
  id: number;
  currentStock: number;
  change: number;
}

@Component({
  selector: 'app-admin-watch-table',
  standalone: true,
  imports: [CommonModule, AppImageComponent],
  templateUrl: './admin-watch-table.component.html',
  styleUrl: './admin-watch-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminWatchTableComponent {
  public readonly watches = input<IWatch[]>([]);

  @Output() public readonly stockChange = new EventEmitter<IStockMutation>();
  @Output() public readonly edit = new EventEmitter<IWatch>();
  @Output() public readonly delete = new EventEmitter<number>();

  public handleStockChange(id: number, currentStock: number, change: number): void {
    if (currentStock + change < 0) {
      return;
    }

    this.stockChange.emit({ id, currentStock, change });
  }
}