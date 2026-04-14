import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    provideAnimations(),
    provideToastr({
      timeOut: 3000,              
      positionClass: 'toast-top-right',  
      preventDuplicates: true,    
      progressBar: true,          
      closeButton: true           
    }),
    provideRouter(routes)
  ]
}).catch(err => console.error(err));