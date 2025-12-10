import { Component, EventEmitter, Input, Output } from '@angular/core';
import { auto } from '../../interfaces/auto';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'app-search-bar',
  imports: [],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  @Input() autos : auto[] = [];
  @Output() onselectAuto = new EventEmitter<auto>();
  selectedAutos : auto[] = [];  
  selectAutoList(brand:string){
    this.selectedAutos = this.autos.filter(auto => auto.brand.toLowerCase().startsWith(brand.toLowerCase()));
    console.log(this.selectedAutos);
}
showdetails(auto : auto) {
this.onselectAuto.emit(auto);}
}



