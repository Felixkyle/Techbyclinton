TECHBYCLINTON WEBSITE
=====================

OPEN IT
  Double-click index.html to preview on your computer.
  To put it online, upload everything in this folder to your hosting
  (cPanel public_html, Netlify, Vercel, GitHub Pages, etc.). index.html is the home page.

CHANGE YOUR NUMBER AND EMAIL
  Open js/products.js. At the top, edit "whatsapp" (country code first, no + or spaces,
  e.g. 2348012345678) and "email".

ADD YOUR OWN PRODUCT PHOTOS
  1. Put the photo in the images folder, e.g. images/iphone-15-pro-max.jpg
     (JPG, PNG or WebP. Photos with a transparent background (PNG or WebP cutouts) look best on the dark design.
      Keep each file under 300 KB so the site stays fast.)
  2. Open js/products.js, find the product line, and put the file name in the last quotes:
        ...,"256GB storage|6.7-inch display","iphone-15-pro-max.jpg"],
     For more than one photo use a list:  ["front.jpg","back.jpg","side.jpg"]
  3. Save. Refresh the page. The drawing is replaced by your photo.
  Products without a photo keep the drawing.

CHANGE PRICES, ADD OR REMOVE PRODUCTS
  Everything lives in js/products.js. Copy an existing line to add a product.
  Prices are plain numbers in naira, e.g. 985000.

MERCHANT WAITLIST
  The "Sell with us" form opens the visitor's email app addressed to your email.
  To collect sign-ups without email, connect the form to a service like Formspree later.

FILES
  index.html        the page
  css/style.css     colours and layout
  js/products.js    your shop data (edit this)
  js/app.js         the shop logic (no need to edit)
  images/logo.png   your logo; put product photos here too
