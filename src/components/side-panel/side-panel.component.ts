import {Component, input} from '@angular/core';
import {MatList, MatListItem, MatListItemIcon} from '@angular/material/list';
import {MatIcon} from '@angular/material/icon';
import {ColorName} from '../../models/note.model';

@Component({
  selector: 'app-side-panel',
  standalone: true,
  imports: [
    MatList,
    MatListItem,
    MatIcon,
    MatListItemIcon
  ],
  templateUrl: './side-panel.component.html',
  styleUrl: './side-panel.component.css'
})
export class SidePanelComponent {
  color = input.required<ColorName>();

  // This component will display a list of options or information in the side panel
  constructor() {
  }
}
