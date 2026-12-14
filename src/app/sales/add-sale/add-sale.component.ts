import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from 'src/app/services/data/data.service';
import { JarSale } from 'src/shared/jarSale';

@Component({
    selector: 'app-add-sale',
    templateUrl: './add-sale.component.html',
    styleUrl: './add-sale.component.css',
    standalone: false
})
export class AddSaleComponent {
private _router: Router = inject(Router)
fb: FormBuilder = new FormBuilder();

saleForm = this.fb.group({
  dateOfSale: [new Date(), Validators.required],
  numberOfJars: [0, [Validators.required, Validators.min(1)]],
  notes:['']
})

constructor(private dataService: DataService){}

async addSale(){
  try{
    await this.dataService.addSale(this.saleForm.value as Partial<JarSale>)
    this._router.navigateByUrl('/sales')
  }
  catch(error: any){
    alert(error.message);
  }
}

}

