import { google } from 'googleapis';

const headers=['Order ID','Date & Time','Customer Name','Phone Number','Email Address','Exact Location','Product Name','Quantity','Price Per Piece','Total Price','Payment Method','Order Status','Notes'];
const auth=new google.auth.JWT({email:process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,key:process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g,'\n'),scopes:['https://www.googleapis.com/auth/spreadsheets']});
const sheets=google.sheets({version:'v4',auth}); const spreadsheetId=process.env.GOOGLE_SHEET_ID; const title=process.env.GOOGLE_SHEET_TAB_NAME||'Sheet 1';
const book=await sheets.spreadsheets.get({spreadsheetId}); const sheet=book.data.sheets?.find(s=>s.properties?.title===title);
if(!sheet || sheet.properties?.sheetId === undefined) throw new Error(`Tab "${title}" was not found. Update GOOGLE_SHEET_TAB_NAME.`);
const sheetId=sheet.properties.sheetId;
await sheets.spreadsheets.values.update({spreadsheetId,range:`${title}!A1:M1`,valueInputOption:'RAW',requestBody:{values:[headers]}});
await sheets.spreadsheets.batchUpdate({spreadsheetId,requestBody:{requests:[
 {updateSheetProperties:{properties:{sheetId,gridProperties:{frozenRowCount:1}},fields:'gridProperties.frozenRowCount'}},
 {repeatCell:{range:{sheetId,startRowIndex:0,endRowIndex:1,startColumnIndex:0,endColumnIndex:13},cell:{userEnteredFormat:{backgroundColor:{red:.03,green:.12,blue:.2},textFormat:{foregroundColor:{red:1,green:1,blue:1},bold:true,fontSize:11},horizontalAlignment:'CENTER',verticalAlignment:'MIDDLE',wrapStrategy:'WRAP'}},fields:'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)'}},
 {repeatCell:{range:{sheetId,startRowIndex:1,startColumnIndex:0,endColumnIndex:13},cell:{userEnteredFormat:{verticalAlignment:'MIDDLE',wrapStrategy:'WRAP'}},fields:'userEnteredFormat(verticalAlignment,wrapStrategy)'}},
 {updateDimensionProperties:{range:{sheetId,dimension:'ROWS',startIndex:0,endIndex:1},properties:{pixelSize:42},fields:'pixelSize'}},
 {autoResizeDimensions:{dimensions:{sheetId,dimension:'COLUMNS',startIndex:0,endIndex:13}}},
 {setBasicFilter:{filter:{range:{sheetId,startRowIndex:0,startColumnIndex:0,endColumnIndex:13}}}},
 {setDataValidation:{range:{sheetId,startRowIndex:1,startColumnIndex:11,endColumnIndex:12},rule:{condition:{type:'ONE_OF_LIST',values:['New Order','Order Confirmed','Order Ongoing','Delivered','Cancelled'].map(userEnteredValue=>({userEnteredValue}))},showCustomUi:true,strict:true}}}
]}});
console.log(`Power Volta order sheet is ready: ${title}`);
