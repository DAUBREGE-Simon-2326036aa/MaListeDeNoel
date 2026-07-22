import { Component } from '@angular/core';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';

@Component({
  selector: 'app-mentions-legales',
  standalone: true,
  imports: [Navbar, Footer],
  templateUrl: './mentions-legales.html',
})
export class MentionsLegales {}
