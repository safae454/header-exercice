import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { TaskList } from './task-list/task-list';
import { ContactForm } from './contact-form/contact-form';

@Component({
  imports: [RouterOutlet, Header, TaskList, ContactForm],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('header-exercice');
}