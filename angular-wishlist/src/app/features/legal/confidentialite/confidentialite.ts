import { Component } from '@angular/core';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';

@Component({
  selector: 'app-confidentialite',
  standalone: true,
  imports: [Navbar, Footer],
  templateUrl: './confidentialite.html',
})
export class Confidentialite {}
