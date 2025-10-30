import { Component } from '@angular/core';
import { AppRoutingModule } from "../../app.routes";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AppRoutingModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
