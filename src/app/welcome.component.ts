import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [RouterLink],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent implements OnInit {
  username: string = 'User';

  ngOnInit() {
    const rawName = history.state.username || 'user';
    this.username = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  }
}
