import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader,
   IonCardSubtitle, IonCardTitle, IonIcon, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { arrowBackCircle, arrowForwardCircle } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, RouterLink, IonCard, IonCardContent,
     IonCardHeader, IonCardSubtitle, IonCardTitle, IonIcon, IonButton],
})

export class HomePage {
  constructor() {
    addIcons({arrowBackCircle, arrowForwardCircle});
  }
}
