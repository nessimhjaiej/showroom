import { Component, Input } from '@angular/core';
import { Auto } from '../../interfaces/auto';
@Component({
  selector: 'app-search-bar',
  imports: [],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  @Input() autos : Auto[] = [];
  selectedAutos : Auto[] = [];  
  selectAutoList(brand:string){
    this.selectedAutos = this.autos.filter(auto => auto.brand.toLowerCase().startsWith(brand.toLowerCase()));
    console.log(this.selectedAutos);
}
}
