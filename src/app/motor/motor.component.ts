import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-motor',
  templateUrl: './motor.component.html',
  styleUrls: ['./motor.component.css']
})
export class MotorComponent {
  Highcharts: typeof Highcharts = Highcharts;
  public speedvalue!:any;
  public voltagevalue!:any;
  public currentvalue!:any;
  updateFlag = false;

  constructor(public http: HttpClient) {}
  ngOnInit(){
    this.getdata();
    setInterval(() => {
      this.getdata();

    }, 5000);
 };

public voltagechart:any = {
   chart: {
    type: 'gauge',
    plotBackgroundColor: null,
    plotBackgroundImage: null,
    plotBorderWidth: 0,
    plotShadow: false,
    height: 392,
},
credits: {
  enabled: false
  },
title: {
  text: "Voltage",
},
pane: {
    startAngle: -90,
    endAngle: 89.9,
    background: null,
    center: ['50%', '75%'],
    size: '110%'
},

yAxis: {
    min: 0,
    max: 100,
    tickPixelInterval: 72,
    tickPosition: 'inside',
    tickColor: '#FFFFFF',
    tickLength: 20,
    tickWidth: 2,
    minorTickInterval: null,
    labels: {
        distance: 20,
        style: {
            fontSize: '14px'
        }
    },
    plotBands: [{
        from: 0,
        to: 50,
        color: '#55BF3B', // green
        thickness: 20
    }, {
        from: 51,
        to: 75,
        color: '#DDDF0D', // yellow
        thickness: 20
    }, {
        from: 76,
        to: 100,
        color: '#DF5353', // red
        thickness: 20
    }],

},

series: [{
    name: 'Voltage',
    data: this.voltagevalue,
    tooltip: {
        valueSuffix: ' V'
    },
    dataLabels: {
        format: '{y} V',
        borderWidth: 0,
        color: (
            Highcharts.defaultOptions.title &&
            Highcharts.defaultOptions.title.style &&
            Highcharts.defaultOptions.title.style.color
        ) || '#333333',
        style: {
            fontSize: '16px'
        }
    },
    dial: {
        radius: '80%',
        backgroundColor: 'gray',
        baseWidth: 12,
        baseLength: '0%',
        rearLength: '0%'
    },
    pivot: {
        backgroundColor: 'gray',
        radius: 6
    }

}]
};
public cutcurrentchart:any = {
  chart: {
    type: 'gauge',
    plotBackgroundColor: null,
    plotBackgroundImage: null,
    plotBorderWidth: 0,
    plotShadow: false,
    // height: 392,
    // width: 600
},
credits: {
  enabled: false
  },
title: {
  text: "Current",
},
pane: {
    startAngle: -90,
    endAngle: 89.9,
    background: null,
    center: ['50%', '75%'],
    size: '110%'
},

yAxis: {
    min: -30,
    max: 30,
    tickPixelInterval: 72,
    tickPosition: 'inside',
    tickColor: '#FFFFFF',
    tickLength: 20,
    tickWidth: 2,
    minorTickInterval: null,
    labels: {
        distance: 20,
        style: {
            fontSize: '14px'
        }
    },
    plotBands: [{
        from: -30,
        to: -21,
        color: '#DF5353', // red
        thickness: 20
    }, {
        from: -20,
        to: -11,
        color: '#DDDF0D', // yellow
        thickness: 20
    }, {
        from: -10,
        to: 0,
        color: '#55BF3B', // green
        thickness: 20
    }, {
      from: 0,
      to: 10,
      color: '#55BF3B', // green
      thickness: 20
  }, {
    from: 11,
    to: 20,
    color: '#DDDF0D', // yellow
    thickness: 20
}, {
  from: 21,
  to: 30,
  color: '#DF5353', // red
  thickness: 20
}
],
},
series: [{
    name: 'Current',
    data: this.currentvalue,
    tooltip: {
        valueSuffix: ' A'
    },
    dataLabels: {
        format: '{y} A',
        borderWidth: 0,
        color: (
            Highcharts.defaultOptions.title &&
            Highcharts.defaultOptions.title.style &&
            Highcharts.defaultOptions.title.style.color
        ) || '#333333',
        style: {
            fontSize: '16px'
        }
    },
    dial: {
        radius: '80%',
        backgroundColor: 'gray',
        baseWidth: 12,
        baseLength: '0%',
        rearLength: '0%'
    },
    pivot: {
        backgroundColor: 'gray',
        radius: 6
    }

}]
};
public speedchart:any= {
  chart: {
     type: 'gauge',
     plotBackgroundImage: null,
    //  height: 392,
     backgroundColor: 'var(--chart-backgroundColor)',
 },
 credits: {
   enabled: false
   },
 
 title: {
   text: 'Speed Chart',
},
 pane: [{
     startAngle: -40,
     endAngle: 40,
     background: null,
     center: ['50%', '145%'],
     size: 800
 },

],

 exporting: {
     enabled: false
 },

 tooltip: {
     enabled: false
 },

 yAxis: [{
     min: 0,
     max: 3500,
     minorTickPosition: 'outside',
     tickPosition: 'outside',
     labels: {
         rotation: 'auto',
         distance: 20,
         style: {
           color: 'var(--chart-weather)',
        }
     },
     plotBands: [{
         from: 3000,
         to: 3500,
         color: '#C02316',
         innerRadius: '100%',
         outerRadius: '105%'
     }],
     pane: 0,
 }, 
],
 series: [{
     name: 'Channel A',
     data: this.speedvalue,

   tooltip: {
    valueSuffix: ' Rpm'
},
     yAxis: 0,
     dial: {
       radius: '100%',
       backgroundColor: 'red',
       baseWidth: 12,
       baseLength: '0%',
       rearLength: '0%'
   },

   pivot: {
     backgroundColor: 'gray',
     radius: 6
 },

   dataLabels: {
    format: '{y} Rpm',
     borderWidth: 0,
     color: (
         Highcharts.defaultOptions.title &&
         Highcharts.defaultOptions.title.style &&
         Highcharts.defaultOptions.title.style.color
     ) || '#333333',
     style: {
         fontSize: '16px',
     }
 },
 }, 
]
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

this.voltageupdate();
this.currentupdate();
this.speedupdate();
            
          } catch (error) {
            reject(error);
          }
        }
      });
    });
  });
}







//motor speed
getspeed(){
  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  Bucket: "powerlab3",
  Key: "motorspeed",
  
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
             const obj = jsonObject;
             
    
const value = obj.MOTOR_SPEED.split(',')[1].trim();
const numberValue = parseFloat(value);
const formattedValue = numberValue.toFixed(2);
const numberValue1 = parseFloat(formattedValue);
            this.speedvalue=[numberValue1]
        
            this.speedupdate() ;
            this.getvoltage();

            };
          }
      )});
       } );
};

//motor voltage
getvoltage(){
  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
   });
 const params = {
  // Bucket: "powerlab2023", 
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
             
const numberValue = parseFloat(jsonObject.MOTORVOLTAGE_MFM1.split(',')[1]);
this.voltagevalue=[numberValue]

this.voltageupdate();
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
  Bucket: "powerlab3",
  Key: "motorcurrent",
  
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
       
const numberValue = parseFloat(jsonObject.MOTORCURRENT_MFM1.split(',')[1]);
this.currentvalue=[numberValue]

              this.currentupdate();
            };
          }
      )});
       } );
};
voltageupdate(){ 

  this.voltagechart.series[0] = {
    data:[this.voltagevalue]
  };

  this.updateFlag = true;
}
currentupdate(){
  this.cutcurrentchart.series[0] = {
    data:[this.currentvalue]
  };

  this.updateFlag = true;  
}
speedupdate(){
  this.speedchart.series[0] = {
    data: [this.speedvalue]
  };

  this.updateFlag = true;
}
}
