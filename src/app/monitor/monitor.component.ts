import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import * as AWS from 'aws-sdk';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-monitor',
  templateUrl: './monitor.component.html',
  styleUrls: ['./monitor.component.css']
})
export class MonitorComponent {

  public sumvolt:any=[];
  public current:any=[];
  public soc:any=[];
  public maxvolt:any=[];
  public maxcellpos:any=[];
  public maxtemp:any=[];
  public maxtemspos:any=[];
  public chgmos:any=[];
  public chgmos1:any;
  public minvolt:any=[];
  public mincellpos:any=[];
  public mintemp:any=[];
  public mintemppos:any=[];
  public dischargemos:any=[];
  public dischargemos1:any;
  public cellnum:any=[];
  public ntcnum:any=[];
  public remaincap:any=[];
  public bmslife:any=[];

  public di1status:any=[];
  public di2status:any=[];
  public di3status:any=[];
  public di4status:any=[];

  public di1status1:any;
  public di2status2:any;
  public di3status3:any;
  public di4status4:any;

  public cycletimes:any=[];

  public do1status:any=[];
  public do2status:any=[];
  public do3status:any=[];
  public do4status:any=[];

  public do1status1:any;
  public do2status2:any;
  public do3status3:any;
  public do4status4:any;


  public soh:any=[];
  public chargingsop:any=[];
  public dischargesop:any=[];
  public cellvoltage1:any=[];
  public cellvoltage2:any=[];
  public cellvoltage3:any=[];
  public cellvoltage4:any=[];
  public cellvoltage5:any=[];
  public cellvoltage6:any=[];
  public cellvoltage7:any=[];
  public cellvoltage8:any=[];
  public cellvoltage9:any=[];
  public cellvoltage10:any=[];
  public cellvoltage11:any=[];
  public cellvoltage12:any=[];
  public cellvoltage13:any=[];
  public cellvoltage14:any=[];
  public cellvoltage15:any=[];
  public cellvoltage16:any=[];
  public cellvoltage17:any=[];
  public cellvoltage18:any=[];
  public cellvoltage19:any=[];
  public batterytemperatue1:any=[];
  public batterytemperatue2:any=[];

  public mapUrl: SafeResourceUrl | undefined;
  constructor(public http: HttpClient,private sanitizer: DomSanitizer) { }
  ngOnInit(){
    this.getdata();
    setInterval(() => {
      this.getdata();
      }, 5000);
    };

    getdata1(){
      const s3 = new AWS.S3({
        accessKeyId: "",
        secretAccessKey: "",
       });
     const params = {
      Bucket: "powerlab3", 
      Key: "data",
      
       };
     return new Promise((resolve, reject) => {
       s3.createBucket({ 
        Bucket: "powerlab3",
      },  () => {
          s3.getObject(params,(err, data) => {
              if (err) {
                  reject(err);
              } else {
                 let getvalues:any =data.Body;
                 let stringgetvalues =getvalues.toString('utf-8')
                 const jsonObject = JSON.parse(stringgetvalues);
                 const datar = jsonObject;
            
                //  const normalArray = datar.split(",");
                  // const Value0 = datar[1];
                  const Value0 = datar.BMS.split(',')[1];
                  this.sumvolt=Value0
              
                  const Value1 = datar.BMS.split(',')[2];
                  this.current=Value1
                  const Value2= datar.BMS.split(',')[3];
                  this.soc=Value2
                  const Value3 = datar.BMS.split(',')[4];
                  let Value3convert=Value3 /1000
                  this.maxvolt=Value3convert
                  const Value4 = datar.BMS.split(',')[5];
                  let Value4convert=Value4/1000
                  this.minvolt=Value4convert
                  const Value5 = datar.BMS.split(',')[6];
                  this.maxcellpos=Value5 
                  const Value6 = datar.BMS.split(',')[7];
                  this.maxtemp=Value6
                  const Value7 = datar.BMS.split(',')[8];
                  this.mintemppos=Value7
                  const Value8 = datar.BMS.split(',')[9];
                  this.mintemp=Value8
                  const Value9 = datar.BMS.split(',')[10];
                  this.maxtemspos=Value9
                  const Value10 = datar.BMS.split(',')[11];
                  const Value11 = datar.BMS.split(',')[12];
                  this.chgmos=Value11

                  if (this.chgmos == 1) {
                    this.chgmos1 = 'ON';
                  } else if (this.chgmos == 0) {
                    this.chgmos1 = 'OFF';
                  } else {

                    this.chgmos1 = 'OFF';
                  }

                  const Value12= datar.BMS.split(',')[13];
                  this.dischargemos=Value12

                if (this.dischargemos== 1) {
                    this.dischargemos1 = 'ON';
                  } else if (this.dischargemos == 0) {
                    this.dischargemos1 = 'OFF';
                  } else {

                    this.dischargemos1 = 'OFF';
                  }

                  const Value13 = datar.BMS.split(',')[14];
                  this.bmslife=Value13
                  const Value14 = datar.BMS.split(',')[15];
                  const Value15 = datar.BMS.split(',')[16];
                  const Value16 = datar.BMS.split(',')[17];
                  this.cellnum=Value16
                  const Value17 = datar.BMS.split(',')[18];
                  this.ntcnum=Value17
                  const Value18 = datar.BMS.split(',')[19];
                  const Value19 = datar.BMS.split(',')[20];
                  const Value20= datar.BMS.split(',')[21];
                    let number:number=Value20
        
                    const binaryNumber = number.toString(2);
                    const binaryNumber1 = parseInt(binaryNumber).toString(2);
             
                    let binaryNumber2 =binaryNumber1[0]
                    this.di1status=binaryNumber2

                  if (this.di1status== 1) {
                    this.di1status1 = 'ON';
                  } else if (this.di1status == 0) {
                    this.di1status1 = 'OFF';
                  } else {

                    this.di1status1 = 'OFF';
                  }

                  let binaryNumber3 =binaryNumber1[1]
                  this.di2status=binaryNumber3
                  if (this.di2status== 1) {
                    this.di2status2 = 'ON';
                  } else if (this.di2status == 0) {
                    this.di2status2= 'OFF';
                  } else {

                    this.di2status2 = 'OFF';
                  }

                  let binaryNumber4 =binaryNumber1[2]
                  this.di3status=binaryNumber4
                  if (this.di3status== 1) {
                    this.di3status3 = 'ON';
                  } else if (this.di3status == 0) {
                    this.di3status3= 'OFF';
                  } else {

                    this.di3status3 = 'OFF';
                  }

                  let binaryNumber5 =binaryNumber1[3]
                  this.di4status=binaryNumber5
                  if (this.di4status== 1) {
                    this.di4status4 = 'ON';
                  } else if (this.di4status == 0) {
                    this.di4status4= 'OFF';
                  } else {

                    this.di4status4 = 'OFF';
                  }

                    let binaryNumber6 =binaryNumber1[4]
                    this.do1status=binaryNumber6
                    if (this.do1status== 1) {
                      this.do1status1 = 'ON';
                    } else if (this.do1status == 0) {
                      this.do1status1= 'OFF';
                    } else {
  
                      this.do1status1 = 'OFF';
                    }
                    let binaryNumber7 =binaryNumber1[5]
                    this.do2status=binaryNumber7
                    if (this.do2status== 1) {
                      this.do2status2 = 'ON';
                    } else if (this.do2status == 0) {
                      this.do2status2= 'OFF';
                    } else {
  
                      this.do2status2 = 'OFF';
                    }
                    let binaryNumber8 =binaryNumber1[6]
                    this.do3status=binaryNumber8
                    if (this.do3status== 1) {
                      this.do3status3 = 'ON';
                    } else if (this.do3status == 0) {
                      this.do3status3= 'OFF';
                    } else {
  
                      this.do3status3= 'OFF';
                    }
                    let binaryNumber9 =binaryNumber1[7]
                    this.do4status=binaryNumber9
                    if (this.do4status== 1) {
                      this.do4status4 = 'ON';
                    } else if (this.do4status == 0) {
                      this.do4status4= 'OFF';
                    } else {
  
                      this.do4status4= 'OFF';
                    }
                  
                  const Value21 = datar.BMS.split(',')[22];
                  let Value21convert=Value21/1000
                  this.cellvoltage1=Value21convert

                  const Value22 = datar.BMS.split(',')[23];
                  let Value22convert=Value22/1000
                  this.cellvoltage2=Value22convert

                  const Value23 = datar.BMS.split(',')[24];
                  let Value23convert=Value23/1000
                  this.cellvoltage3=Value23convert

                  const Value24 = datar.BMS.split(',')[25];
                  let Value24convert=Value24/1000
                  this.cellvoltage4=Value24convert

                  const Value25 = datar.BMS.split(',')[26];
                   let Value25convert=Value25/1000
                  this.cellvoltage5=Value25convert

                  const Value26 = datar.BMS.split(',')[27];
                   let Value26convert=Value26/1000
                  this.cellvoltage6=Value26convert

                  const Value27 = datar.BMS.split(',')[28];
                   let Value27convert=Value27/1000
                  this.cellvoltage7=Value27convert

                  const Value28 = datar.BMS.split(',')[29];
                   let Value28convert=Value28/1000
                  this.cellvoltage8=Value28convert

                  const Value29 = datar.BMS.split(',')[30];
                  let Value29convert=Value29/1000
                  this.cellvoltage9=Value29convert

                  const Value30 = datar.BMS.split(',')[31];
                  let Value30convert=Value30/1000
                  this.cellvoltage10=Value30convert

                  const Value31 = datar.BMS.split(',')[32];
                   let Value31convert=Value31/1000
                  this.cellvoltage11=Value31convert

                  const Value32 = datar.BMS.split(',')[33];
                   let Value32convert=Value32/1000
                  this.cellvoltage12=Value32convert

                  const Value33 = datar.BMS.split(',')[34];
                   let Value33convert=Value33/1000
                  this.cellvoltage13=Value33convert

                  const Value34 = datar.BMS.split(',')[35];
                   let Value34convert=Value34/1000
                  this.cellvoltage14=Value34convert

                  const Value35 = datar.BMS.split(',')[36];
                   let Value35convert=Value35/1000
                  this.cellvoltage15=Value35convert

                  const Value36 = datar.BMS.split(',')[37];
                   let Value36convert=Value36/1000
                  this.cellvoltage16=Value36convert

                  const Value37 = datar.BMS.split(',')[38];
                   let Value37convert=Value37/1000
                  this.cellvoltage17=Value37convert

                  const Value38 = datar.BMS.split(',')[39];
                   let Value38convert=Value38/1000
                  this.cellvoltage18=Value38convert

                  const Value39 = datar.BMS.split(',')[40];
                   let Value39convert=Value39/1000
                  this.cellvoltage19=Value39convert

                  const Value40 = datar.BMS.split(',')[41];
                  this.batterytemperatue1=Value40


                  const Value41 = datar.BMS.split(',')[42];
                  this.batterytemperatue2=Value41
  

                  const Value42 = datar.BMS.split(',')[43];
                  const valueFromBackend = Value42; 
                  const cleanedValue = valueFromBackend.slice(0, -1); 
                  this.mincellpos=cleanedValue

                  const Value45 = datar.BMS.split(',')[45];   //voltage
                  const Value46 = datar.BMS.split(',')[46];   //current
                  this.getdata2();
                };
              }
          )});
           } );
    };
    getdata2(){
      const s3 = new AWS.S3({
        accessKeyId: "",
        secretAccessKey: "",
       });
     const params = {
      Bucket: "powerlab3", 
      Key: "remain",
      
       };
     return new Promise((resolve, reject) => {
       s3.createBucket({ 
        Bucket: "powerlab3",
      },  () => {
          s3.getObject(params,(err, data) => {
              if (err) {
                  reject(err);
              } else {
    
                 let getvalues:any =data.Body;
                 let stringgetvalues =getvalues.toString('utf-8')
                 const jsonObject = JSON.parse(stringgetvalues);
                 const datar = jsonObject;
                const data1 = datar;
  
                // Split the string by comma and get the second part, then remove any leading or trailing spaces
                const remainCapacityString = data1.REMAINCAPACITY.split(',')[1].trim();
                // Convert the string to a number
                const remainCapacity = parseInt(remainCapacityString);
                const totalremaincap = remainCapacity / 1000;
                this.remaincap=totalremaincap

                };
              }
          )});
           } );
    };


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
    
    console.log(bmsArray)
    let desiredValue1 = bmsArray[4];
    let desiredNumber1 = Number(desiredValue1);
    let soccalculation1 = desiredNumber1/1000
    this.maxvolt = soccalculation1;
    
    let desiredValue2 = bmsArray[5];
    let desiredNumber2 = Number(desiredValue2);
    let soccalculation2 = desiredNumber2/1000
    this.minvolt = soccalculation2;
    
    
    let desiredValue3 = bmsArray[6];
    let desiredNumber3 = Number(desiredValue3);
    let soccalculation3 = desiredNumber3
    this.maxcellpos = soccalculation3
    




    
    let desiredValue4 = bmsArray[21];
    let desiredNumber4 = Number(desiredValue4);
    let number:number=desiredNumber4
    const binaryNumber = number.toString(2);
    const binaryNumber1 = parseInt(binaryNumber).toString(2);

    let binaryNumber2 =binaryNumber1[0]
    this.di1status=binaryNumber2

  if (this.di1status== 1) {
    this.di1status1 = 'ON';
  } else if (this.di1status == 0) {
    this.di1status1 = 'OFF';
  } else {

    this.di1status1 = 'OFF';
  }

  let binaryNumber3 =binaryNumber1[1]
  this.di2status=binaryNumber3
  if (this.di2status== 1) {
    this.di2status2 = 'ON';
  } else if (this.di2status == 0) {
    this.di2status2= 'OFF';
  } else {

    this.di2status2 = 'OFF';
  }

  let binaryNumber4 =binaryNumber1[2]
  this.di3status=binaryNumber4
  if (this.di3status== 1) {
    this.di3status3 = 'ON';
  } else if (this.di3status == 0) {
    this.di3status3= 'OFF';
  } else {

    this.di3status3 = 'OFF';
  }

  let binaryNumber5 =binaryNumber1[3]
  this.di4status=binaryNumber5
  if (this.di4status== 1) {
    this.di4status4 = 'ON';
  } else if (this.di4status == 0) {
    this.di4status4= 'OFF';
  } else {

    this.di4status4 = 'OFF';
  }

    let binaryNumber6 =binaryNumber1[4]
    this.do1status=binaryNumber6
    if (this.do1status== 1) {
      this.do1status1 = 'ON';
    } else if (this.do1status == 0) {
      this.do1status1= 'OFF';
    } else {

      this.do1status1 = 'OFF';
    }
    let binaryNumber7 =binaryNumber1[5]
    this.do2status=binaryNumber7
    if (this.do2status== 1) {
      this.do2status2 = 'ON';
    } else if (this.do2status == 0) {
      this.do2status2= 'OFF';
    } else {

      this.do2status2 = 'OFF';
    }
    let binaryNumber8 =binaryNumber1[6]
    this.do3status=binaryNumber8
    if (this.do3status== 1) {
      this.do3status3 = 'ON';
    } else if (this.do3status == 0) {
      this.do3status3= 'OFF';
    } else {

      this.do3status3= 'OFF';
    }
    let binaryNumber9 =binaryNumber1[7]
    this.do4status=binaryNumber9
    if (this.do4status== 1) {
      this.do4status4 = 'ON';
    } else if (this.do4status == 0) {
      this.do4status4= 'OFF';
    } else {

      this.do4status4= 'OFF';
    }
  

    let desiredValue5 = bmsArray[17];
    let desiredNumber5 = Number(desiredValue5);
    let soccalculation5 = desiredNumber5
    this.cellnum = soccalculation5


    let desiredValue6 = bmsArray[18];
    let desiredNumber6 = Number(desiredValue6);
    let soccalculation6 = desiredNumber6
    this.ntcnum = soccalculation6

    let desiredValue7 = bmsArray[43];
    let desiredNumber7 = Number(desiredValue7);
    let soccalculation7 = desiredNumber7
    this.mincellpos = soccalculation7


    let desiredValue8 = bmsArray[7];
    let desiredNumber8 = Number(desiredValue8);
    let soccalculation8 = desiredNumber8
    this.maxtemp = soccalculation8

    let desiredValue9 = bmsArray[9];
    let desiredNumber9 = Number(desiredValue9);
    let soccalculation9 = desiredNumber9
    this.mintemp = soccalculation9


    let desiredValue10 = bmsArray[75];
    let desiredNumber10 = Number(desiredValue10);
    let soccalculation10 = desiredNumber10/1000
    this.remaincap = soccalculation10



    let desiredValue11 = bmsArray[10];
    let desiredNumber11 = Number(desiredValue11);
    let soccalculation11 = desiredNumber11
    this.maxtemspos = soccalculation11
    
    let desiredValue12 = bmsArray[8];
    let desiredNumber12 = Number(desiredValue12);
    let soccalculation12 = desiredNumber12
    this.mintemppos = soccalculation12

    let desiredValue13 = bmsArray[14];
    let desiredNumber13 = Number(desiredValue13);
    let soccalculation13 = desiredNumber13
    this.bmslife = soccalculation13
    
    

    // let desiredValue4 = bmsArray[21];
    // let desiredNumber4 = Number(desiredValue4);
    // let number:number=desiredNumber4

    const Value11 = bmsArray[12];
    this.chgmos=Value11

    if (this.chgmos == 1) {
      this.chgmos1 = 'ON';
    } else if (this.chgmos == 0) {
      this.chgmos1 = 'OFF';
    } else {

      this.chgmos1 = 'OFF';
    }

    const Value12= bmsArray[13];
    this.dischargemos=Value12

  if (this.dischargemos== 1) {
      this.dischargemos1 = 'ON';
    } else if (this.dischargemos == 0) {
      this.dischargemos1 = 'OFF';
    } else {

      this.dischargemos1 = 'OFF';
    }

    

    // const Value16 = datar.BMS.split(',')[17];
    // this.cellnum=Value16
    // const Value17 = datar.BMS.split(',')[18];
    // this.ntcnum=Value17

    let desiredValue14 = bmsArray[22];
    let desiredNumber14 = Number(desiredValue14);
    let soccalculation14 = desiredNumber14/1000
    this.cellvoltage1 = soccalculation14

    let desiredValue15 = bmsArray[23];
    let desiredNumber15 = Number(desiredValue15);
    let soccalculation15 = desiredNumber15/1000
    this.cellvoltage2 = soccalculation15

    let desiredValue16 = bmsArray[24];
    let desiredNumber16 = Number(desiredValue16);
    let soccalculation16 = desiredNumber16/1000
    this.cellvoltage3 = soccalculation16

    let desiredValue17 = bmsArray[25];
    let desiredNumber17 = Number(desiredValue17);
    let soccalculation17 = desiredNumber17/1000
    this.cellvoltage4 = soccalculation17


    let desiredValue18 = bmsArray[26];
    let desiredNumber18 = Number(desiredValue18);
    let soccalculation18 = desiredNumber18/1000
    this.cellvoltage5 = soccalculation18


    let desiredValue19 = bmsArray[27];
    let desiredNumber19 = Number(desiredValue19);
    let soccalculation19 = desiredNumber19/1000
    this.cellvoltage6 = soccalculation19


    let desiredValue20 = bmsArray[28];
    let desiredNumber20 = Number(desiredValue20);
    let soccalculation20 = desiredNumber20/1000
    this.cellvoltage7 = soccalculation20

    let desiredValue21 = bmsArray[29];
    let desiredNumber21 = Number(desiredValue21);
    let soccalculation21 = desiredNumber21/1000
    this.cellvoltage8 = soccalculation21

    let desiredValue22 = bmsArray[30];
    let desiredNumber22 = Number(desiredValue22);
    let soccalculation22 = desiredNumber22/1000
    this.cellvoltage9 = soccalculation22

    let desiredValue23 = bmsArray[31];
    let desiredNumber23 = Number(desiredValue23);
    let soccalculation23 = desiredNumber23/1000
    this.cellvoltage10 = soccalculation23

    let desiredValue24 = bmsArray[32];
    let desiredNumber24 = Number(desiredValue24);
    let soccalculation24 = desiredNumber24/1000
    this.cellvoltage11 = soccalculation24

    let desiredValue25 = bmsArray[33];
    let desiredNumber25 = Number(desiredValue25);
    let soccalculation25 = desiredNumber25/1000
    this.cellvoltage12 = soccalculation25

    let desiredValue26 = bmsArray[34];
    let desiredNumber26 = Number(desiredValue26);
    let soccalculation26 = desiredNumber26/1000
    this.cellvoltage13 = soccalculation26

    let desiredValue27 = bmsArray[35];
    let desiredNumber27 = Number(desiredValue27);
    let soccalculation27 = desiredNumber27/1000
    this.cellvoltage14 = soccalculation27

    let desiredValue28 = bmsArray[36];
    let desiredNumber28 = Number(desiredValue28);
    let soccalculation28 = desiredNumber28/1000
    this.cellvoltage15 = soccalculation28

    let desiredValue29 = bmsArray[37];
    let desiredNumber29 = Number(desiredValue29);
    let soccalculation29 = desiredNumber29/1000
    this.cellvoltage16 = soccalculation29

    let desiredValue30 = bmsArray[38];
    let desiredNumber30 = Number(desiredValue30);
    let soccalculation30 = desiredNumber30/1000
    this.cellvoltage17 = soccalculation30

    let desiredValue31 = bmsArray[39];
    let desiredNumber31 = Number(desiredValue31);
    let soccalculation31 = desiredNumber31/1000
    this.cellvoltage18 = soccalculation31

    let desiredValue32 = bmsArray[40];
    let desiredNumber32 = Number(desiredValue32);
    let soccalculation32 = desiredNumber32/1000
    this.cellvoltage19 = soccalculation32

    let desiredValue33 = bmsArray[41];
    let desiredNumber33 = Number(desiredValue33);
    let soccalculation33 = desiredNumber33
    this.batterytemperatue1 = soccalculation33

    let desiredValue34 = bmsArray[42];
    let desiredNumber34 = Number(desiredValue34);
    let soccalculation34 = desiredNumber34
    this.batterytemperatue2 = soccalculation34
    






                
              } catch (error) {
                reject(error);
              }
            }
          });
        });
      });
    }
}