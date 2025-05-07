import { Component } from '@angular/core';
import { MatList, MatListItem } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-side-panel',
  standalone: true,
  imports: [
    MatList,
    MatListItem,
    MatIcon
  ],
  templateUrl: './side-panel.component.html',
  styleUrl: './side-panel.component.css'
})
export class SidePanelComponent {
  // This component will display a list of options or information in the side panel
  constructor() {}
}
