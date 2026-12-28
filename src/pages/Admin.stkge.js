import wixLocation from 'wix-location';

$w('#button1').onClick((event) => {
  wixLocation.to("thelittlcoattage.com");
    const headers = new Headers()
headers.append("Content-Type", "application/json")

const body = {
  "Date": $w('#datePicker1').value,
  "EndDate": $w('#datePicker2').value
}

const options = {
  method: "POST",
  headers,
  mode: "cors",
  body: JSON.stringify(body),
}

fetch("https://eocqkc1g04t5vat.m.pipedream.net", options)    
})



$w('#button2').onClick((event) => {
    wixLocation.to("thelittlcoattage.com");
  const headers = new Headers()
headers.append("Content-Type", "application/json")

const body = {
  "Date": $w('#datePicker1').value,
  "EndDate": $w('#datePicker2').value
}

const options = {
  method: "POST",
  headers,
  mode: "cors",
  body: JSON.stringify(body),
}

fetch("https://eotauidit00uagl.m.pipedream.net", options)    
})
