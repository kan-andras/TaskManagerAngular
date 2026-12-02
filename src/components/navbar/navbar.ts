import { Component } from '@angular/core';
import { RouterModule, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../app/services/auth.service';
import { OnInit } from '@angular/core';
import { ChangeDetectorRef, inject } from '@angular/core';


@Component({
  imports: [RouterModule, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {

  constructor(
    private auth: AuthService
  ) {}

  loggedUser: string = '';
  isLoggedIn: boolean = false;

  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.auth.user$.subscribe((user) => {
      this.isLoggedIn = !!user;
      this.loggedUser = user?.name ?? '';
      this.cdr.markForCheck();
    });
  }
}
