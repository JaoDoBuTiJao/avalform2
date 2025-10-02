import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent,
   IonCardHeader, IonCardSubtitle, IonCardTitle, IonIcon, IonButton, IonButtons,
   IonBackButton,  IonAvatar, IonItem, IonLabel } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page2',
  templateUrl: './page2.page.html',
  styleUrls: ['./page2.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, RouterLink, IonCard, IonCardContent,
    IonCardHeader, IonCardSubtitle, IonCardTitle, IonIcon, IonButton, IonButtons, IonBackButton,
    IonAvatar, IonItem, IonLabel],

})
export class Page2Page implements OnInit {

  constructor() { 
  }

  ngOnInit() {
  }

}
