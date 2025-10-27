import { Component,ViewChild, ElementRef } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import { HttpClient } from '@angular/common/http';
import * as AWS from 'aws-sdk';
import 'jspdf-autotable';
@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent {
  occurrencesOf1710827448:any;
  convertedTimestamps: string[] = [];
  Voltages:any;
  Current:any;
  Soc:any;
  alldata:any;

  occurrencesOf1710827448kmph:any;
  convertedTimestampskmph: string[] = [];
  kmph:any;


  occurrencesOf1710827448motorspeed:any;
  convertedTimestampmotorspeed: string[] = [];
  motorspeed:any;

  occurrencesOf1710827448motorcurrent:any;
  convertedTimestampmotorcurrent: string[] = [];
  motorcurrent:any;


  occurrencesOf1710827448motorvoltage:any;
  convertedTimestampmotorvoltage: string[] = [];
  motorvoltage:any;

  public socvalue:any[]=[];
  public kmphvalue:any[]=[];
  public sumvolt:any=[];
  public current:any=[];
  public socdate:any=[];
  public soctime:any=[];
  public kmphdate:any=[];
  public kmphtime:any=[];
  public alldataarrays:any=[];
  public allvoltagearrays:any=[];
  public allcurrentarrays:any=[];
  public allsocarrays:any=[];
  public alltimestamparrays1:any=[];
  public alltimestamparrays2: any[] = [];
  public allkmpharrays:any=[];
  public allkmphtimestamparrays:any=[];
  public speedappendtime:any=[];
  public speedappenddata:any=[];
  public currentappendtime:any=[];
  public currentappenddata:any=[];
  public voltageappendtime:string[]=[];
  public voltageappenddata:any=[];
  public temperature:any;
  public panelpower:any;
  public panelvoltage:any;
  public panelcurrent:any;
  currentPage = 1;
  itemsPerPage = 20;



  // currentPage: number = 0;
  // itemsPerPage: number = 10; // Adjust this value as needed
  allData: any[] = [];
  paginatedData: any[] = [];
  data: any[] = [];
  rowIndex: any;

  showSNoAndDateHeader: boolean = true; // Control the display of "S.No" and "Date" headers
  showSNoAndDate: boolean = true; // Control the display of "S.No" and "Date" rows

  // Add other necessary code
  // recentFiles: AWS.S3.ObjectList = [];
  recentData: any[] = [];
  constructor(public http: HttpClient) { 


  }
  ngOnInit(){
    
    this.data1();

    // this.updatePagination();


   setInterval(() => {
    this.data1();

    // this.updatePagination();

   },10000);



 };

 updatePagination() {
  const startIndex = this.currentPage * this.itemsPerPage;
  const endIndex = startIndex + this.itemsPerPage;
  this.paginatedData = this.allData.slice(startIndex, endIndex);
}
 @ViewChild('table', { static: false }) tableRef!: ElementRef;


exportToPDF() {
  this.data1();

  const doc = new jsPDF();

  // const columns = [
  //   '#', 'Date and Time', 'Voltage', 'Current', 'SOC', 'Date and Time (KMPH)',
  //   'KMPH', 'Date and Time (Motor Speed)', 'Motor Speed', 'Date and Time (Motor Voltage)',
  //   'Motor Voltage'
  // ];
  const columns = [
    '#', 'Date and Time', 'Voltage', 'Current', 'SOC',
    'KMPH', 'Motor Speed','Motor Current',
    'Motor Voltage'
  ];
  const options = {
    startY: 10,
    margin: { top: 10 },
    pageBreak: 'auto',
    beforePageContent: function (data: any) {
      doc.setFontSize(10);
    },
  };

  const tableData = [];

  for (let i = 0; i < this.convertedTimestamps.length; i++) {
    const rowData = [
      (i + 1).toString(),
      this.convertedTimestamps[i],
      this.Voltages[i],
      this.Current[i],
      this.Soc[i],
      // this.convertedTimestampskmph[i],
      this.kmph[i],
      // this.convertedTimestampmotorspeed[i],
      this.motorspeed[i],
      this.motorcurrent[i],
      // this.convertedTimestampmotorvoltage[i],
      this.motorvoltage[i],
      // this.temperature[i],
      // this.panelpower[i],
      // this.panelvoltage[i],
      // this.panelcurrent[i]

    ];
    tableData.push(rowData);

    if ((i + 1) % this.itemsPerPage === 0 || i === this.convertedTimestamps.length - 1) {
      (doc as any).autoTable(columns, tableData, options);
      tableData.length = 0;
      doc.addPage();
    }
  }

  doc.save('table.pdf');
}

exportToExcel() {
  this.data1();

  const workbook = XLSX.utils.book_new();
  // const worksheetData = [['#', 'Date and Time', 'Voltage', 'Current', 'SOC', 'Date and Time (KMPH)',
  //                         'KMPH', 'Date and Time (Motor Speed)', 'Motor Speed', 'Date and Time (Motor Voltage)',
  //                         'Motor Voltage']];
                          const worksheetData = [['#', 'Date and Time', 'Voltage', 'Current', 'SOC',
                          'KMPH', 'Motor Speed','Motor Current',
                          'Motor Voltage']];
  for (let i = 0; i < this.convertedTimestamps.length; i++) {
    const rowData = [
      (i + 1).toString(),
      this.convertedTimestamps[i],
      this.Voltages[i],
      this.Current[i],
      this.Soc[i],
      // this.convertedTimestampskmph[i],
      this.kmph[i],
      // this.convertedTimestampmotorspeed[i],
      this.motorspeed[i],
      this.motorcurrent[i],
      // this.convertedTimestampmotorvoltage[i],
      this.motorvoltage[i],
      // this.temperature[i],
      // this.panelpower[i],
      // this.panelvoltage[i],
      // this.panelcurrent[i]
    ];
    worksheetData.push(rowData);
  }

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const worksheetName = 'Sheet 1';
  XLSX.utils.book_append_sheet(workbook, worksheet, worksheetName);

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  this.saveAsExcelFile(excelBuffer, 'table');
}

saveAsExcelFile(buffer: any, fileName: string): void {
  const data: Blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
  });
  FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + '.xlsx');
}




getTotalPages(): number {
  const totalEntries = this.allvoltagearrays.length; 
  const totalPages = Math.ceil(totalEntries / this.itemsPerPage);
  return totalPages;
}
setCurrentPage(page: number) {
  this.currentPage = page;
}
getPageData(): any[][] {
  const pageData: any[][] = [];
  const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  const endIndex = startIndex + this.itemsPerPage;

  for (let i = startIndex; i < endIndex; i++) {
    const rowData = [
      (i + 1).toString(),
      this.alltimestamparrays2[i],
      this.allvoltagearrays[i],
      this.allcurrentarrays[i],
      this.allsocarrays[i],
      this.allkmphtimestamparrays[i],
      this.allkmpharrays[i],
      this.speedappendtime[i],
      this.speedappenddata[i],
      this.voltageappendtime[i],
      this.voltageappenddata[i]
    ];
    pageData.push(rowData);
  }

  return pageData;
}

async data1() {
  const AWS = require('aws-sdk');

  const s3 = new AWS.S3({
    accessKeyId: "",
    secretAccessKey: "",
  });

  const params = {
    Bucket: "powerlab4",
    Prefix: "bmsappend/",
  };

  const getAllObjects = async (params:any) => {
    try {
      let allObjects:any = [];
      let isTruncated = true;
      let continuationToken = null;

      while (isTruncated) {
        const data:any = await s3.listObjectsV2({
          ...params,
          ContinuationToken: continuationToken
        }).promise();

        allObjects = allObjects.concat(data.Contents);

        isTruncated = data.IsTruncated;
        continuationToken = data.NextContinuationToken;
      }

      return allObjects;
    } catch (err) {
      throw err;
    }
  };

  const getObjectData = async (object: { Key: any; }) => {
    try {
      const data = await s3.getObject({ Bucket: params.Bucket, Key: object.Key }).promise();
      return JSON.parse(data.Body.toString('utf-8'));
    } catch (err) {
      throw err;
    }
  };

  const getAnalyzervalues = async () => {
    try {
      const objects = await getAllObjects(params);
      const occurrences = await Promise.all(objects.map((object:any) => getObjectData(object)));
      this.alldata = occurrences;
 
       this.getLast200Data();


    } catch (error) {

    }
  };

  await getAnalyzervalues();
}
getLast200Data() {
  // if (this.alldata.length > 200) {
  //   this.recentData = this.alldata.slice(-200);
    if (this.alldata.length > 200) {
      this.recentData = this.alldata.slice(-200);
  } else {
    this.recentData = this.alldata;
  }




  let data = this.recentData.map(item => {
    const bmsArray = item.BMS.split(','); // Split the BMS field into an array
    const timestamp = Number(bmsArray[0]); // Convert the first element to a number
    return new Date(timestamp * 1000).toLocaleString(); // Convert timestamp to date and time
  });
  

  this.convertedTimestamps = data ;



// Process the data to extract the second value and divide each by 10
let data2 = this.recentData.map(item => {
  const bmsArray = item.BMS.split(','); // Split the BMS field into an array
  return Number(bmsArray[1]); // Convert the second element to a number
}).map(value => value / 10); // Divide each value by 10

this.Voltages = data2

  
// Process the data to extract the second value and divide each by 10
let data3 = this.recentData.map(item => {
  const bmsArray = item.BMS.split(','); // Split the BMS field into an array
  return Number(bmsArray[2]); // Convert the second element to a number
}).map(value => (value -30000)/ 10); // Divide each value by 10


this.Current = data3


// Process the data to extract the second value and divide each by 10
let data4 = this.recentData.map(item => {
  const bmsArray = item.BMS.split(','); // Split the BMS field into an array
  return Number(bmsArray[3]); // Convert the second element to a number
}).map(value => value / 10); // Divide each value by 10

this.Soc = data4


// Process the data to extract the second value and divide each by 10
let data5 = this.recentData.map(item => {
  const bmsArray = item.BMS.split(','); // Split the BMS field into an array
  return Number(bmsArray[86]); // Convert the second element to a number
}).map(value => value); // Divide each value by 10

this.kmph = data5

// Process the data to extract the second value and divide each by 10
let data6 = this.recentData.map(item => {
  const bmsArray = item.BMS.split(','); // Split the BMS field into an array
  return Number(bmsArray[85]); // Convert the second element to a number
}).map(value => value); // Divide each value by 10


this.motorspeed = data6


// Process the data to extract the second value and divide each by 10
let data7 = this.recentData.map(item => {
  const bmsArray = item.BMS.split(','); // Split the BMS field into an array
  return Number(bmsArray[99]); // Convert the second element to a number
}).map(value => (value/1000)); // Divide each value by 10


 this.motorvoltage = data7


let data8 = this.recentData.map(item => {
  const bmsArray = item.BMS.split(','); // Split the BMS field into an array
  return Number(bmsArray[100]); // Convert the second element to a number
}).map(value => (value/1000)); // Divide each value by 10


this.motorcurrent = data8

}














}