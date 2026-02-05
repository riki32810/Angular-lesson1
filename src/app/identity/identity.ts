import { Component } from '@angular/core';


@Component({
  selector: 'app-identity',
  imports: [],
  templateUrl: './identity.html',
  styleUrl: './identity.scss',
})
export class Identity {
isIsraeli=true;
firstName="eli";
lastName="cohen";
numOfChildren=2;
identityCard="123456789"
BornDate=new Date(1980,5,15);
imageSrc="/moma.jpg"
text="הסתר תמונה"
isHidden=false;
 colculateAge(){
 return new Date().getFullYear() - new Date(this.BornDate).getFullYear();
}

  showMessage() {
    this.isHidden = !this.isHidden; 
    this.text = this.isHidden ? "הצג תמונה" : "הסתר תמונה"; 
  }
}
