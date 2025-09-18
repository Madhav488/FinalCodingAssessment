import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { EmployeeListComponent } from './app/components/employee-list/employee-list.component';
import { EmployeeAddComponent } from './app/components/employee-add/employee-add.component';

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),        // HttpClientModule replacement
  ]
});