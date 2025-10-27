import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import * as AWS from 'aws-sdk';

@Component({
  selector: 'app-mfm',
  templateUrl: './mfm.component.html',
  styleUrls: ['./mfm.component.css']
})
export class MfmComponent {
  TotalFlow:number=200;
  temperature1:any;
  temperature2:any;
  voltage:any;
  current:any;
  power:any;
  vibration:any;
  constructor(public rout:Router,private http: HttpClient) {

   }
  ngOnInit(): void {
    this.getdata();
    setInterval(()=>{
      this.getdata();

    },5000)
  }

  getdata() {
    const s3 = new AWS.S3({
      accessKeyId: "",
      secretAccessKey: "",
    });
    const params = {
      Bucket: "powerlab4",
      Key: "data",
    };
    return new Promise((resolve, reject) => {
        s3.createBucket({ Bucket: "powerlab4" }, () => {
        s3.getObject(params, (err, data) => {
          if (err) {
            reject(err);
          } else {
            try {
              let getvalues: any = data.Body;
              let stringgetvalues = getvalues.toString('utf-8');
              const jsonObject = JSON.parse(stringgetvalues);
  let bmsString = jsonObject.BMS;
  let bmsArray = bmsString.split(',');
  
  
  let desiredValue1 = bmsArray[65];
  let desiredNumber1 = Number(desiredValue1);
  let soccalculation1 = desiredNumber1
  this.temperature1 = soccalculation1;
  
  let desiredValue2 = bmsArray[66];
  let desiredNumber2 = Number(desiredValue2);
  let soccalculation2 = desiredNumber2
  this.temperature2 = soccalculation2;
  
  

  
  
  let desiredValue4 = bmsArray[70];
  let desiredNumber4 = Number(desiredValue4);
  let soccalculation4 = desiredNumber4
  this.voltage= [soccalculation4]
  
  
  let desiredValue5 = bmsArray[71];
  let desiredNumber5 = Number(desiredValue5);
  let soccalculation5 = (desiredNumber5/1000).toFixed(1)
  this. current = soccalculation5


  let desiredValue6 = bmsArray[72];
  let desiredNumber6 = Number(desiredValue6);
  let soccalculation6 = (desiredNumber6/1000).toFixed(1)
  this. power = soccalculation6


  // let desiredValue3 = bmsArray[3];
  // let desiredNumber3 = Number(desiredValue3);
  // let soccalculation3 = desiredNumber3/10
  // this.socvalue = [soccalculation3]
  // let soccalculation4 = desiredNumber4.toFixed(1);

  // temperature1
  // temperature2
  // voltage
  // current
  // power
              
            } catch (error) {
              reject(error);
            }
          }
        });
      });
    });
  }
}
