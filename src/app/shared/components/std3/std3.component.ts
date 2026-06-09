import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Std3Service } from '../../services/std3.service';

@Component({
  selector: 'app-std3',
  templateUrl: './std3.component.html',
  styleUrls: ['./std3.component.scss']
})
export class Std3Component implements OnInit {

  @ViewChild('stdform3') stdform3 !: NgForm

  constructor(private snackbar : Std3Service) { }

  ngOnInit(): void {
  }


  onSubmit(){
    if(this.stdform3.valid)
      this.stdform3.reset()

    this.snackbar.OpenSnackBar(`Studetn registration successfully complated.`)
  }


}
