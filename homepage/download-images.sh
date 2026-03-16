#!/bin/bash
# Download all homepage images from SGGS website
BASE="https://www.sggs.ac.in"
DIR="$(dirname "$0")"

echo "Downloading SGGS Homepage Images..."

# --- Logos ---
curl -sL "$BASE/uploads/logos/main_header.png"          -o "$DIR/images/logos/main_header.png"
curl -sL "$BASE/uploads/logos/1740389717.jpg"           -o "$DIR/images/logos/1740389717.jpg"
curl -sL "$BASE/uploads/1e.png"                         -o "$DIR/images/logos/1e.png"

# --- Banners (carousel) ---
curl -sL "$BASE/uploads/home_banner/1773221678.webp"    -o "$DIR/images/banners/1773221678.webp"
curl -sL "$BASE/uploads/home_banner/1773032661.webp"    -o "$DIR/images/banners/1773032661.webp"
curl -sL "$BASE/uploads/home_banner/1771817002.webp"    -o "$DIR/images/banners/1771817002.webp"
curl -sL "$BASE/uploads/home_banner/1771397353.webp"    -o "$DIR/images/banners/1771397353.webp"
curl -sL "$BASE/uploads/home_banner/1771136974.webp"    -o "$DIR/images/banners/1771136974.webp"
curl -sL "$BASE/uploads/home_banner/1771136857.webp"    -o "$DIR/images/banners/1771136857.webp"
curl -sL "$BASE/uploads/home_banner/1771137025.webp"    -o "$DIR/images/banners/1771137025.webp"
curl -sL "$BASE/uploads/home_banner/1771137063.webp"    -o "$DIR/images/banners/1771137063.webp"
curl -sL "$BASE/uploads/home_banner/1769161735.webp"    -o "$DIR/images/banners/1769161735.webp"
curl -sL "$BASE/uploads/home_banner/1671861047.png"     -o "$DIR/images/banners/1671861047.png"
curl -sL "$BASE/uploads/home_banner/1670069016.png"     -o "$DIR/images/banners/1670069016.png"
curl -sL "$BASE/uploads/home_banner/1665387599.png"     -o "$DIR/images/banners/1665387599.png"
curl -sL "$BASE/uploads/home_banner/2.jpg"              -o "$DIR/images/banners/2.jpg"

# --- Institute Photos ---
curl -sL "$BASE/uploads/New%20folder/1.png"             -o "$DIR/images/logos/institute_1.png"

# --- Special Facilities ---
curl -sL "$BASE/uploads/display_content_images/1759675149.webp" -o "$DIR/images/facilities/1759675149.webp"
curl -sL "$BASE/uploads/display_content_images/1746444027.webp" -o "$DIR/images/facilities/1746444027.webp"
curl -sL "$BASE/uploads/display_content_images/1723055760.webp" -o "$DIR/images/facilities/1723055760.webp"
curl -sL "$BASE/uploads/display_content_images/1723055811.webp" -o "$DIR/images/facilities/1723055811.webp"
curl -sL "$BASE/uploads/display_content_images/1731149471.webp" -o "$DIR/images/facilities/1731149471.webp"
curl -sL "$BASE/uploads/display_content_images/1731149459.webp" -o "$DIR/images/facilities/1731149459.webp"
curl -sL "$BASE/uploads/display_content_images/1723055707.webp" -o "$DIR/images/facilities/1723055707.webp"
curl -sL "$BASE/uploads/display_content_images/1723055691.webp" -o "$DIR/images/facilities/1723055691.webp"
curl -sL "$BASE/uploads/display_content_images/1723055678.webp" -o "$DIR/images/facilities/1723055678.webp"
curl -sL "$BASE/uploads/display_content_images/1731149441.webp" -o "$DIR/images/facilities/1731149441.webp"
curl -sL "$BASE/uploads/display_content_images/1723055886.webp" -o "$DIR/images/facilities/1723055886.webp"

# --- Gallery ---
curl -sL "$BASE/uploads/home_banner/1743584041.webp"    -o "$DIR/images/gallery/1743584041.webp"
curl -sL "$BASE/uploads/home_banner/1743584041_o.jpg"   -o "$DIR/images/gallery/1743584041_o.jpg"
curl -sL "$BASE/uploads/home_banner/1743584025.webp"    -o "$DIR/images/gallery/1743584025.webp"
curl -sL "$BASE/uploads/home_banner/1743584025_o.JPG"   -o "$DIR/images/gallery/1743584025_o.jpg"
curl -sL "$BASE/uploads/home_banner/1743584016.webp"    -o "$DIR/images/gallery/1743584016.webp"
curl -sL "$BASE/uploads/home_banner/1743584016_o.JPG"   -o "$DIR/images/gallery/1743584016_o.jpg"
curl -sL "$BASE/uploads/home_banner/1743583988.webp"    -o "$DIR/images/gallery/1743583988.webp"
curl -sL "$BASE/uploads/home_banner/1743583988_o.JPG"   -o "$DIR/images/gallery/1743583988_o.jpg"
curl -sL "$BASE/uploads/home_banner/1743583975.webp"    -o "$DIR/images/gallery/1743583975.webp"
curl -sL "$BASE/uploads/home_banner/1743583975_o.JPG"   -o "$DIR/images/gallery/1743583975_o.jpg"
curl -sL "$BASE/uploads/home_banner/1743583965.webp"    -o "$DIR/images/gallery/1743583965.webp"
curl -sL "$BASE/uploads/home_banner/1743583965_o.JPG"   -o "$DIR/images/gallery/1743583965_o.jpg"

# --- Newspaper / Press ---
curl -sL "$BASE/uploads/home_banner/1773311863.webp"    -o "$DIR/images/news/1773311863.webp"
curl -sL "$BASE/uploads/home_banner/1773311863_o.jpeg"  -o "$DIR/images/news/1773311863_o.jpeg"
curl -sL "$BASE/uploads/home_banner/1773289202.webp"    -o "$DIR/images/news/1773289202.webp"
curl -sL "$BASE/uploads/home_banner/1773289202_o.jpeg"  -o "$DIR/images/news/1773289202_o.jpeg"
curl -sL "$BASE/uploads/home_banner/1773212270.webp"    -o "$DIR/images/news/1773212270.webp"
curl -sL "$BASE/uploads/home_banner/1773212270_o.jpeg"  -o "$DIR/images/news/1773212270_o.jpeg"
curl -sL "$BASE/uploads/home_banner/1773212233.webp"    -o "$DIR/images/news/1773212233.webp"
curl -sL "$BASE/uploads/home_banner/1773212233_o.jpeg"  -o "$DIR/images/news/1773212233_o.jpeg"
curl -sL "$BASE/uploads/home_banner/1772685876.webp"    -o "$DIR/images/news/1772685876.webp"
curl -sL "$BASE/uploads/home_banner/1772685876_o.jpeg"  -o "$DIR/images/news/1772685876_o.jpeg"
curl -sL "$BASE/uploads/home_banner/1772254823.webp"    -o "$DIR/images/news/1772254823.webp"
curl -sL "$BASE/uploads/home_banner/1772254823_o.jpeg"  -o "$DIR/images/news/1772254823_o.jpeg"

# --- News/Events Display Images ---
curl -sL "$BASE/uploads/display_content_images/1762948040.webp" -o "$DIR/images/news/1762948040.webp"
curl -sL "$BASE/uploads/display_content_images/1762931568.webp" -o "$DIR/images/news/1762931568.webp"
curl -sL "$BASE/uploads/display_content_images/1758886515.webp" -o "$DIR/images/news/1758886515.webp"

# --- Alumni Photos ---
curl -sL "$BASE/uploads/alumni/1724934766.webp"         -o "$DIR/images/alumni/1724934766.webp"
curl -sL "$BASE/uploads/alumni/1724935428.webp"         -o "$DIR/images/alumni/1724935428.webp"
curl -sL "$BASE/uploads/alumni/1724935457.webp"         -o "$DIR/images/alumni/1724935457.webp"
curl -sL "$BASE/uploads/alumni/1724935544.webp"         -o "$DIR/images/alumni/1724935544.webp"
curl -sL "$BASE/uploads/alumni/1724935592.webp"         -o "$DIR/images/alumni/1724935592.webp"
curl -sL "$BASE/uploads/alumni/1724935633.webp"         -o "$DIR/images/alumni/1724935633.webp"
curl -sL "$BASE/uploads/alumni/1727948253.webp"         -o "$DIR/images/alumni/1727948253.webp"

# --- Icons / SVGs ---
curl -sL "$BASE/fornt_assets/images/icon/menu__bar-3.svg"           -o "$DIR/images/icons/menu__bar-3.svg"
curl -sL "$BASE/fornt_assets/images/blog/small-thumb-1.jpg"         -o "$DIR/images/icons/small-thumb-1.jpg"
curl -sL "$BASE/fornt_assets/images/campus/campus__vector.svg"      -o "$DIR/images/icons/campus__vector.svg"
curl -sL "$BASE/fornt_assets/images/testimonial/quote.svg"          -o "$DIR/images/icons/quote.svg"

echo "Done! All images downloaded to $DIR/images/"
