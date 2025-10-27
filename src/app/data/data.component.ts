import { Component} from '@angular/core';
import * as AWS from 'aws-sdk';
import * as Highcharts from 'highcharts';
import HC_more from "highcharts/highcharts-more";
HC_more(Highcharts);
import { HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.css']
})
export class DataComponent {
  
  public socvalue:any;
  public kmphvalue:any;
  public sumvolt:any=[];
  public current:any=[];
  public MotorSpeed:any=[];
 
  constructor(public http: HttpClient) { }
 ngOnInit(){
  this.getdata();
  setInterval(() => {
    this.getdata();
  }, 5000);

   

};
public soc: any = {
  series: [75],
  chart: {
    height: 400,
    width: 500,
    type: "radialBar",
  },
  colors: ["#51CB5E"],
  plotOptions: {
    radialBar: {
      hollow: {
        margin: 0,
        size: "70%",
      },
      track: {
        background: "#289A48",
        dropShadow: {
          enabled: true,
          top: 2,
          left: 0,
          blur: 4,
          opacity: 0.15,
        },
      },
      dataLabels: {
        name: {
          offsetY: -60,
          color: "#fff",
          fontSize: "20px",
        },
        value: {
          color: "#fff",
          fontSize: "50px",
          show: true,
        },
      },
    },
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      type: "horizontal",
      shadeIntensity: 0.5,
      gradientToColors: ["#87D4F9"],
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100],
      color:["#4EC95C"],
    },
  },
  stroke: {
    lineCap: "round",
  },
  responsive: {
    rules: [
      {
        condition: {
          maxWidth: 320,
        },
        chartOptions: {
          chart: {
            height: 100,
            width: 180,
             },
        },
      },
    ],
  },
  labels: ["SOC"],
};

public kmph: any = {
  series: [75],
  chart: {
    height: 400,
    width: 500,
    type: "radialBar",
  },
  plotOptions: {
    radialBar: {
      hollow: {
        margin: 0,
        size: "70%",
        },
      track: {
        background: "#E53D30",   //circle background
        dropShadow: {
          enabled: true,
          top: 2,
          left: 0,
          blur: 4,
          opacity: 0.15,

        },
      },
      dataLabels: {
        name: {
          offsetY: -60,
          color: "#fff",
          fontSize: "20px",
        },
        value: {
          color: "#fff",
          fontSize: "50px",
          show: true,
          formatter: function (val: any) {
            if (typeof val === 'number' && !isNaN(val)) {
              return val.toFixed(6);
            } else {
              return val;
            }
          },
          
        },
      },
    },
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      type: "horizontal",
      shadeIntensity: 0.5,
      gradientToColors: [], // Empty array to be populated dynamically
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100],
      color:["#4EC95C"]
    },
    colors: ['#51CB5E']
  },
  stroke: {
    lineCap: "round",
  },
  theme: {
    monochrome: {
      enabled: true,
      color: '#51CB5E', // Set the color of the progress bar to green
    },
  },
  responsive: {
    rules: [
      {
        condition: {
          maxWidth: 320, 
        },

        chartOptions: {
          chart: {
            height: 200, 
            width: 280, 
          },
        },
      },

    ],
  },
  colors: ['#51CB5E'],
  labels: ["KMPH"],
};
//kmph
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


let desiredValue1 = bmsArray[1];
let desiredNumber1 = Number(desiredValue1);
let soccalculation1 = desiredNumber1/10
this.sumvolt = soccalculation1;

let desiredValue2 = bmsArray[2];
let desiredNumber2 = Number(desiredValue2);
let soccalculation2 = (desiredNumber2 -30000)/10
this.current = soccalculation2;


let desiredValue3 = bmsArray[3];
let desiredNumber3 = Number(desiredValue3);
let soccalculation3 = desiredNumber3/10
this.socvalue = [soccalculation3]


let desiredValue4 = bmsArray[86];
let desiredNumber4 = Number(desiredValue4);
let soccalculation4 = desiredNumber4.toFixed(1);
this.kmphvalue= [soccalculation4]


let desiredValue5 = bmsArray[85];
let desiredNumber5 = Number(desiredValue5);
let soccalculation5 = desiredNumber5
this.MotorSpeed = soccalculation5

this.updatechartssoc();
this.updatechartskmph();

            
          } catch (error) {
            reject(error);
          }
        }
      });
    });
  });
}
updatechartssoc() {


  this.soc.series = this.socvalue;
};
updatechartskmph() {
  this.kmph.series = [this.kmphvalue];
};
}
