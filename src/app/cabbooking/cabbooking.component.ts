import { Component } from '@angular/core';

@Component({
  selector: 'app-cabbooking',
 standalone:false,
  templateUrl: './cabbooking.component.html',
  styleUrl: './cabbooking.component.css'
})
export class CabbookingComponent {
  form = {
    name: '',
    email: '',
    whatsapp: '',
    pickup: '',
    drop: '',
    date: '',
    hour: '',
    minute: '',
    meridian: 'AM'
  };

  hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
  minutes = ['00', '15', '30', '45'];

  bookCab() {
    const time = `${this.form.hour}:${this.form.minute} ${this.form.meridian}`;
    const adminNumber = '+918398974086'; // Replace with actual admin number (without +)

    const msg = `🚖 *New Cab Booking Request* 🚖

*Name:* ${this.form.name}
*Email:* ${this.form.email}
*Phone No.:* ${this.form.whatsapp}
*Pickup:* ${this.form.pickup}
*Drop:* ${this.form.drop}
*Date:* ${this.form.date}
*Time:* ${time}`;

    const encodedMsg = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${adminNumber}?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  }
}
