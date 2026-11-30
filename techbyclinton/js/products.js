/* ===== TECHBYCLINTON SHOP DATA — edit this file to change your shop ===== */
window.SHOP={
  name:"TechByClinton",
  whatsapp:"2340000000000",          // your WhatsApp number, country code first, no + or spaces
  email:"hello@techbyclinton.com",   // where merchant sign-ups are sent
  vendor:"TechByClinton",            // the vendor store shown on each device
  verified:true                      // set false if devices are not yet verified before sale
};

/* Battery health per device (optional). key = device name in lowercase with dashes. Example:
   window.BATTERY={"iphone-14-128gb":"89%"}; */
window.BATTERY={};

/* Brands shown in the sidebar. key = used in the web address. */
window.BRANDS=[
  {key:"iphone",label:"iPhone and Apple",blurb:"iPhones, MacBooks and iPads."},
  {key:"samsung",label:"Samsung",blurb:"Galaxy phones, laptops and tablets."},
  {key:"google-pixel",label:"Google Pixel",blurb:"Pixel phones and tablets."},
  {key:"redmi",label:"Redmi",blurb:"Xiaomi Redmi phones and pads."},
  {key:"tecno",label:"Tecno",blurb:"Camon and Spark phones, plus laptops."},
  {key:"infinix",label:"Infinix",blurb:"Note and Hot phones, plus laptops."}
];

/* Products. Each line:
   [name, brand key, drawing style, colour, price in naira, condition, "spec|spec|spec", photos]
   PHOTOS: leave "" to show the drawing. To use a photo, put the file in the images folder and
   write its name, e.g. "iphone-15-pro-max.jpg". For several photos use a list: ["a.jpg","b.jpg"].
   Drawing styles: ip ip2 sg px rm tc ix (phones), lap (laptop), tab (tablet). */
window.PRODUCTS=[
 ["iPhone 15 Pro Max 256GB","iphone","ip","#8d8f96",1950000,"Brand new","256GB storage|6.7-inch Super Retina display|Titanium design|USB-C",""],
 ["iPhone 14 128GB","iphone","ip2","#b9a7d6",985000,"UK used","128GB storage|6.1-inch display|Dual camera|Battery health checked",""],
 ["iPhone 13 128GB","iphone","ip2","#d96c7c",720000,"UK used","128GB storage|6.1-inch display|Dual camera|Battery health checked",""],
 ["MacBook Air M2 13-inch","iphone","lap","#5d79ff",1450000,"UK used","Apple M2 chip|8GB memory|256GB SSD|13.6-inch display",""],
 ["iPad 10th Gen 64GB","iphone","tab","#e6a18e",620000,"Brand new","64GB storage|10.9-inch display|Wi-Fi|USB-C",""],
 ["Samsung Galaxy S24 Ultra 256GB","samsung","sg","#4a4a52",1780000,"Brand new","256GB storage|6.8-inch display|200MP camera|S Pen included",""],
 ["Samsung Galaxy Z Flip5 256GB","samsung","sg","#9ec5c0",1120000,"UK used","256GB storage|Foldable display|Flex mode|Dual camera",""],
 ["Samsung Galaxy A55 5G 128GB","samsung","sg","#6f86d6",540000,"Brand new","128GB storage|6.6-inch display|50MP camera|5G",""],
 ["Samsung Galaxy Book3","samsung","lap","#3a4a8a",980000,"Brand new","Intel Core i5|8GB memory|512GB SSD|15.6-inch display",""],
 ["Samsung Galaxy Tab S9","samsung","tab","#2f3a66",880000,"Brand new","128GB storage|11-inch AMOLED display|S Pen included|Wi-Fi",""],
 ["Pixel 8 Pro 128GB","google-pixel","px","#cfd6e6",1090000,"UK used","128GB storage|6.7-inch display|Google Tensor G3|Best-in-class camera",""],
 ["Pixel 7a 128GB","google-pixel","px","#e6a18e",560000,"UK used","128GB storage|6.1-inch display|64MP camera|5G",""],
 ["Pixel Tablet","google-pixel","tab","#7b93ff",690000,"Brand new","128GB storage|10.95-inch display|Charging speaker dock|Wi-Fi",""],
 ["Redmi Note 13 Pro 256GB","redmi","rm","#3d3f9c",385000,"Brand new","256GB storage|6.67-inch AMOLED display|200MP camera|67W charging",""],
 ["Redmi 13C 128GB","redmi","rm","#2e8b72",165000,"Brand new","128GB storage|6.74-inch display|50MP camera|5000mAh battery",""],
 ["Redmi Pad","redmi","tab","#4a5aa8",210000,"Brand new","128GB storage|10.61-inch display|Quad speakers|Wi-Fi",""],
 ["Tecno Camon 30 256GB","tecno","tc","#8b5cf6",340000,"Brand new","256GB storage|6.78-inch AMOLED display|50MP camera|70W charging",""],
 ["Tecno Spark 20 Pro","tecno","tc","#1f9d8a",178000,"Brand new","256GB storage|6.78-inch 120Hz display|50MP camera|5000mAh battery",""],
 ["Tecno Megabook T1","tecno","lap","#1f9d8a",520000,"Brand new","Intel Core i5|16GB memory|512GB SSD|15.6-inch display",""],
 ["Infinix Note 40 Pro","infinix","ix","#e58a2e",295000,"Brand new","256GB storage|6.78-inch AMOLED display|108MP camera|Wireless charging",""],
 ["Infinix Hot 40i","infinix","ix","#2f6f4f",135000,"Brand new","128GB storage|6.56-inch display|50MP camera|5000mAh battery",""],
 ["Infinix INBook Y1 Plus","infinix","lap","#e58a2e",430000,"Brand new","Intel Core i3|8GB memory|256GB SSD|15.6-inch display",""]
];
