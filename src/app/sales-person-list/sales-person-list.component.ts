import { Component, OnInit } from '@angular/core';
import { SalesPerson } from './sales-person';

@Component({
  selector: 'app-sales-person-list',
  standalone: false,
  templateUrl: './sales-person-list.component.html',
  styleUrl: './sales-person-list.component.css',
})
export class SalesPersonListComponent implements OnInit {
  salesPersonList: SalesPerson[] = [
    new SalesPerson('Malia', 'Peterson', 'mpeterson@email.com', 0),
    new SalesPerson('Krystal', 'Moose', 'kmoose@email.com', 100000),
    new SalesPerson('Jordan', 'Yaskuee', 'jyaskuee@email.com', 30000),
    new SalesPerson('Hanna', 'Hahn', 'mpeterson@email.com', 84000),
    new SalesPerson('Nicolas', 'Rampsan', 'nrampsan@email.com', 77000),
  ];

  constructor() {}

  ngOnInit(): void {}
}
