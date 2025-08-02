import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";


import { AppRoutingModule } from "./app.routing-module";



import { HttpClientModule } from '@angular/common/http';
import { HomeComponent } from "./home/home.component";
import { CabbookingComponent } from "./cabbooking/cabbooking.component";
// import { AdminComponent } from "./admin/admin.component";















@NgModule({
    declarations:[AppComponent,
       HomeComponent , CabbookingComponent     ],
    bootstrap:[AppComponent],
    imports: [FormsModule,
         BrowserModule,
         CommonModule
         ,AppRoutingModule,
        ReactiveFormsModule,
    HttpClientModule]
})

export class AppModule{}