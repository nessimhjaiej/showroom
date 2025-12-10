import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { auto } from '../../interfaces/auto';

@Component({
  standalone: true,
  selector: 'app-search-bar',
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent implements OnChanges {
  @Input() autos: auto[] = [];
  @Output() onselectAuto = new EventEmitter<auto>();
  selectedAutos: auto[] = [];

  brandFilter = '';
  maxPrice: number | null = null;
  minAvailability: number | null = null;
  minPower: number | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['autos']) {
      this.selectedAutos = [...this.autos];
    }
  }

  applyFilters(): void {
    const brand = this.brandFilter.trim().toLowerCase();

    this.selectedAutos = this.autos.filter((autoItem) => {
      const matchesBrand = brand
        ? autoItem.brand.toLowerCase().includes(brand) || autoItem.model.toLowerCase().includes(brand)
        : true;
      const matchesPrice = this.maxPrice != null ? autoItem.price <= this.maxPrice : true;
      const matchesAvailability = this.minAvailability != null ? autoItem.availability >= this.minAvailability : true;
      const matchesPower = this.minPower != null ? autoItem.power >= this.minPower : true;

      return matchesBrand && matchesPrice && matchesAvailability && matchesPower;
    });
  }

  showdetails(autoItem: auto): void {
    this.onselectAuto.emit(autoItem);
  }
}
