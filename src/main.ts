import {bootstrapApplication} from '@angular/platform-browser';
import {appConfig} from './app/app.config';
import {AppComponent} from './app/app.component';


if ('windowControlsOverlay' in navigator) {
  const overlay: any = navigator.windowControlsOverlay;

  // Check if the overlay is visible
  console.log('Window Controls Overlay:', overlay.visible ? 'Visible' : 'Not Visible');

  // Listen for changes in overlay visibility
  overlay.addEventListener('geometrychange', () => {
    const bounds = overlay.getTitlebarAreaRect();
    console.log('Overlay bounds updated:', bounds);

    // if (bounds.height > 0) {
    //   document.body.style.paddingTop = `${bounds.height}px`;
    // } else {
    //   document.body.style.paddingTop = '0px';
    // }
  });
}


bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
