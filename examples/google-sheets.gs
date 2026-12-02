/**
 * Google Sheets custom function: =WEEPLE_CFT(24, 18, 18, 10)
 * Extensions > Apps Script, paste this file, save, then use it in a cell.
 */
function WEEPLE_CFT(length, width, height, qty) {
  var url = "https://www.weeple.in/api/v1/calculators/cft-calculator/run?dimUnit=in" +
    "&length=" + length + "&width=" + width + "&height=" + height + "&qty=" + (qty || 1);
  var data = JSON.parse(UrlFetchApp.fetch(url).getContentText());
  return data.results[0].value;
}
