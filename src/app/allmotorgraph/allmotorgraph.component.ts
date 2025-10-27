import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-allmotorgraph',
  templateUrl: './allmotorgraph.component.html',
  styleUrls: ['./allmotorgraph.component.css']
})
export class AllmotorgraphComponent {
  Highcharts: typeof Highcharts = Highcharts;

  public speedvalue:any;
  public voltagevalue:any;
  public currentvalue:any;
  public modbus:any=[];
  public modbusdate: any=[];
  public modbusdate1: any=[];
  public timeStrArray = [];
  public socvalue:any[]=[];
  public kmphvalue:any[]=[];
  public sumvolt:any=[];
  public current:any=[];
  public time:any=[];
  public time1:any[]=[];
  public time2:any[]=[];
  updateFlag = false;

  constructor(public http: HttpClient) {}
  ngOnInit(){
    this.getdata();
    setInterval(() => {
      // this.getdataspeed();
      // this.getcurrentvoltage()
      this.getdata();
      // this.getcurrent();

    }, 5000);
 };
 public voltagechart:any={
    chart: {
        type: 'spline',
        height: 372,
        backgroundColor: 'var(--chart-backgroundColor)',
    },
    credits: {
      enabled: false
      },
      legend: {
        enabled: false
     },
    
    title: {
        text: 'Voltage',


        align: 'left',
        style: {
          color: 'var(--chart-weather)',
       }
    },
    xAxis: {
       categories: this.time,
      min: 0,
      title: {
          text: 'Time',
          align: 'high',
          style: {
            color:'var(--chart-weathers)'
          }
      },
      labels: {
          style: {
            color:'var(--chart-weathers)'
          }
      },
      },

    plotOptions: {
      series: {
        color: '#F23482'
      },
    },
    series: [{
        name: 'value',

data:[this.sumvolt],

tooltip: {
  valueSuffix: 'V'
},
    },

  ],
    navigation: {
        menuItemStyle: {
            fontSize: '10px'
        }
}

    
 }
 public currentchart:any={
    chart: {
      type: 'spline',
      height: 372,
      backgroundColor: 'var(--chart-backgroundColor)',
  },
  credits: {
    enabled: false
    },
    legend: {
      enabled: false
   },
  
  title: {
      text: 'Current',


      align: 'left',
      style: {
        color: 'var(--chart-weather)',
     }
  },
  xAxis: {
     categories: this.time,
    min: 0,
    title: {
        text: 'Time',
        align: 'high',
        style: {
          color:'var(--chart-weathers)'
        }
    },
    labels: {
        style: {
          color:'var(--chart-weathers)'
        }
    },
    },

  plotOptions: {
      spline: {
          lineWidth: 4,
          states: {
              hover: {
                  lineWidth: 5
              }
          },
          marker: {
              enabled: false
          },

      }
  },
  series: [{
      name: 'value',

data:[this.current],

tooltip: {
valueSuffix: 'A'
},
  },

],
  navigation: {
      menuItemStyle: {
          fontSize: '10px'
      }
}

  
  
}
public kmphchart:any={
    chart: {
      type: 'spline',
      height: 372,
      backgroundColor: 'var(--chart-backgroundColor)',
  },
  credits: {
    enabled: false
    },
    legend: {
      enabled: false
   },
  
  title: {
      text: 'Speed',


      align: 'left',
      style: {
        color: 'var(--chart-weather)',
     }
  },
  xAxis: {
     categories: this.time,
    min: 0,
    title: {
        text: 'Time',
        align: 'high',
        style: {
          color:'var(--chart-weathers)'
        }
    },
    labels: {
        style: {
          color:'var(--chart-weathers)'
        }
    },
    },

  plotOptions: {
    series: {
      color: '#F23482'
    },
  },
  series: [{
      name: 'value',

data:[this.kmphvalue],

tooltip: {
valueSuffix: 'km/h'
},
  },

],
  navigation: {
      menuItemStyle: {
          fontSize: '10px'
      }
}

}




//motor voltage
getvoltage(){
  const s3 = new AWS.S3({

    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  // Bucket: "powerlab2023", 
  // Bucket: "powerlabpr3",
  Bucket: "powerlab3",
  Key: "motorvoltage",
  
   };
 return new Promise((resolve, reject) => {
   s3.createBucket({ 
      // Bucket: "powerlab2023",
      Bucket: "powerlab3",
  },  () => {
      s3.getObject(params,(err, data) => {
          if (err) {
              reject(err);
          } else {

             let getvalues:any =data.Body;
             let stringgetvalues =getvalues.toString('utf-8')
             const jsonObject = JSON.parse(stringgetvalues);
         

const value = parseFloat(jsonObject.MOTORVOLTAGE_MFM1.split(' ')[0]);

// const timestamp = value; // Your timestamp in seconds
const timestamp = value; // Your input timestamp

const date = new Date(timestamp * 1000); // Convert to milliseconds
const hours = date.getHours() % 12 || 12; // Get hours in 12-hour format
const period = date.getHours() >= 12 ? 'PM' : 'AM'; // Determine AM or PM
const formattedHours = hours.toString().padStart(2, '0'); // Ensure 2-digit format
const minutes = date.getMinutes().toString().padStart(2, '0'); // Ensure 2-digit format
const seconds = date.getSeconds().toString().padStart(2, '0'); // Ensure 2-digit format

const formattedTime = `${formattedHours}:${minutes}:${seconds} ${period}`;




this.time=formattedTime;


const numberValue = parseFloat(jsonObject.MOTORVOLTAGE_MFM1.split(',')[1]);
this.voltagevalue=[numberValue]

this.updatevoltage();
this.getcurrent();

            };
          }
      )});
       } );
};
//motor current
getcurrent(){
  const s3 = new AWS.S3({

    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  // Bucket: "powerlab2023", 
  // Bucket: "powerlabpr3",
  Bucket: "powerlab3",
  Key: "motorcurrent",
  
   };
 return new Promise((resolve, reject) => {
   s3.createBucket({ 
      // Bucket: "powerlab2023",
      // Bucket: "powerlabpr3",
      Bucket: "powerlab3",
  },  () => {
      s3.getObject(params,(err, data) => {
          if (err) {
              reject(err);
          } else {
            let getvalues:any =data.Body;
            let stringgetvalues =getvalues.toString('utf-8')
            const jsonObject = JSON.parse(stringgetvalues);
const numberValue = parseFloat(jsonObject.MOTORCURRENT_MFM1.split(',')[1]);
this.currentvalue=[numberValue]
              // this.currentupdate();
              this.updatecurrent();
              this.getdataspeed();
            };
          }
      )});
       } );
};

//motorspeed
getdataspeed(){
  const s3 = new AWS.S3({

    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  // Bucket: "powerlab2023", 
  // Bucket: "powerlabpr3",
  Bucket: "powerlab3",
  Key: "motorspeed",
  
   };
 return new Promise((resolve, reject) => {
   s3.createBucket({ 
      // Bucket: "powerlab2023",
      Bucket: "powerlab3",
  },  () => {
      s3.getObject(params,(err, data) => {
          if (err) {
              reject(err);
          } else {

             let getvalues:any =data.Body;
             let stringgetvalues =getvalues.toString('utf-8')
             const jsonObject = JSON.parse(stringgetvalues);



const value = parseFloat(jsonObject.MOTOR_SPEED.split(',')[1]).toFixed(2);



const numberValue = parseFloat(value);



             this.speedvalue=[numberValue]

             this.updatechartskmph();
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


let desiredValue0 = bmsArray[0];
let desiredNumber0 = Number(desiredValue0);
let soccalculation0 = desiredNumber0

// this.sumvolt = soccalculation1;


// Convert the timestamp to milliseconds
let timestampInMilliseconds = soccalculation0 * 1000;

// Create a new Date object
let date = new Date(timestampInMilliseconds);

// Format the date and time
let formattedDate = date.toLocaleString(); // This will give you the local date and time string


this.time = formattedDate

let desiredValue1 = bmsArray[99];
let desiredNumber1 = Number(desiredValue1);
let soccalculation1 = desiredNumber1/1000
this.voltagevalue = soccalculation1;

let desiredValue2 = bmsArray[100];
let desiredNumber2 = Number(desiredValue2);
let soccalculation2 = desiredNumber2/1000
this.currentvalue = soccalculation2;






let desiredValue5 = bmsArray[85];
let desiredNumber5 = Number(desiredValue5);
let soccalculation5 = desiredNumber5
this.speedvalue = soccalculation5

this.updatevoltage();
this.updatecurrent();
this.updatechartskmph();
            
          } catch (error) {
            reject(error);
          }
        }
      });
    });
  });
}


updatevoltage(){
  const newDatas3 = this.voltagevalue;
  const seriesDatas3 = this.voltagechart.series[0].data.concat(newDatas3);
  this.voltagechart.series[0].data = seriesDatas3.slice(-10);
  
  const newData3 = this.time;
  const seriesData3 = this.voltagechart.xAxis.categories.concat(newData3);
  this.voltagechart.xAxis.categories= seriesData3.slice(-10);
  
  this.updateFlag = true;
};
updatecurrent(){
  const newDatascurrent = this.currentvalue;
  const seriesDatascurrent = this.currentchart.series[0].data.concat(newDatascurrent);
  this.currentchart.series[0].data = seriesDatascurrent.slice(-10);

  const newDatacurrenttime = this.time;
  const seriesDatacurrenttime = this.currentchart.xAxis.categories.concat(newDatacurrenttime);
  this.currentchart.xAxis.categories= seriesDatacurrenttime.slice(-10);

  this.updateFlag = true;
};
updatechartskmph(){
  const newDataskmph = this.speedvalue;
  const seriesDataskmph = this.kmphchart.series[0].data.concat(newDataskmph);
  this.kmphchart.series[0].data = seriesDataskmph.slice(-10);

  const newDatakmphtime = this.time;
  const seriesDatakmphtime = this.kmphchart.xAxis.categories.concat(newDatakmphtime);
  this.kmphchart.xAxis.categories= seriesDatakmphtime.slice(-10);

  this.updateFlag = true;
};
}
