import {Component, input} from '@angular/core';
import {MatList, MatListItem, MatListItemIcon} from '@angular/material/list';
import {MatIcon} from '@angular/material/icon';
import {ColorName} from '../../models/note.model';
import {MatDialog} from '@angular/material/dialog';
import {SettingsDialogComponent} from '../settings-dialog/settings-dialog.component';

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

  constructor(private dialog: MatDialog) {
  }

  openSettingsDialog(): void {
    const dialogRef = this.dialog.open(SettingsDialogComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The settings dialog was closed with result:', result);
    });
  }
}
