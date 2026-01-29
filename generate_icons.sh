#!/bin/bash
# Generate iOS App Icons using sips
# Usage: ./generate_icons.sh <source_image_path>

SOURCE=$1
DEST="ios/rn_boilerplate/Images.xcassets/AppIcon.appiconset"

if [ -z "$SOURCE" ]; then
    echo "Usage: $0 <source_image>"
    exit 1
fi

if [ ! -f "$SOURCE" ]; then
    echo "Error: Source image not found at $SOURCE"
    exit 1
fi

mkdir -p "$DEST"

# Icon sizes and names based on standard requirements
# Format: size filename
items=(
    "20 Icon-App-20x20@1x.png"
    "40 Icon-App-20x20@2x.png"
    "60 Icon-App-20x20@3x.png"
    "29 Icon-App-29x29@1x.png"
    "58 Icon-App-29x29@2x.png"
    "87 Icon-App-29x29@3x.png"
    "40 Icon-App-40x40@1x.png"
    "80 Icon-App-40x40@2x.png"
    "120 Icon-App-40x40@3x.png"
    "60 Icon-App-60x60@1x.png"
    "120 Icon-App-60x60@2x.png"
    "180 Icon-App-60x60@3x.png"
    "76 Icon-App-76x76@1x.png"
    "152 Icon-App-76x76@2x.png"
    "167 Icon-App-83.5x83.5@2x.png"
    "1024 Icon-App-1024x1024@1x.png"
)

# JSON content starter
json_content='{
  "images" : ['

for item in "${items[@]}"; do
    size=$(echo "$item" | cut -d ' ' -f 1)
    name=$(echo "$item" | cut -d ' ' -f 2)
    
    echo "Generating $name ($size x $size)..."
    sips -z $size $size "$SOURCE" --out "$DEST/$name" > /dev/null

    # Add to JSON content (simplified logic for this script)
    # real Contents.json logic is complex with scale/idiom. 
    # For now, we will WRITE a standard Contents.json after the loop.
done

# Write the standard Contents.json for iOS
cat > "$DEST/Contents.json" <<EOF
{
  "images" : [
    {
      "size" : "20x20",
      "idiom" : "iphone",
      "filename" : "Icon-App-20x20@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "20x20",
      "idiom" : "iphone",
      "filename" : "Icon-App-20x20@3x.png",
      "scale" : "3x"
    },
    {
      "size" : "29x29",
      "idiom" : "iphone",
      "filename" : "Icon-App-29x29@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "29x29",
      "idiom" : "iphone",
      "filename" : "Icon-App-29x29@3x.png",
      "scale" : "3x"
    },
    {
      "size" : "40x40",
      "idiom" : "iphone",
      "filename" : "Icon-App-40x40@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "40x40",
      "idiom" : "iphone",
      "filename" : "Icon-App-40x40@3x.png",
      "scale" : "3x"
    },
    {
      "size" : "60x60",
      "idiom" : "iphone",
      "filename" : "Icon-App-60x60@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "60x60",
      "idiom" : "iphone",
      "filename" : "Icon-App-60x60@3x.png",
      "scale" : "3x"
    },
    {
      "size" : "20x20",
      "idiom" : "ipad",
      "filename" : "Icon-App-20x20@1x.png",
      "scale" : "1x"
    },
    {
      "size" : "20x20",
      "idiom" : "ipad",
      "filename" : "Icon-App-20x20@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "29x29",
      "idiom" : "ipad",
      "filename" : "Icon-App-29x29@1x.png",
      "scale" : "1x"
    },
    {
      "size" : "29x29",
      "idiom" : "ipad",
      "filename" : "Icon-App-29x29@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "40x40",
      "idiom" : "ipad",
      "filename" : "Icon-App-40x40@1x.png",
      "scale" : "1x"
    },
    {
      "size" : "40x40",
      "idiom" : "ipad",
      "filename" : "Icon-App-40x40@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "76x76",
      "idiom" : "ipad",
      "filename" : "Icon-App-76x76@1x.png",
      "scale" : "1x"
    },
    {
      "size" : "76x76",
      "idiom" : "ipad",
      "filename" : "Icon-App-76x76@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "83.5x83.5",
      "idiom" : "ipad",
      "filename" : "Icon-App-83.5x83.5@2x.png",
      "scale" : "2x"
    },
    {
      "size" : "1024x1024",
      "idiom" : "ios-marketing",
      "filename" : "Icon-App-1024x1024@1x.png",
      "scale" : "1x"
    }
  ],
  "info" : {
    "version" : 1,
    "author" : "xcode"
  }
}
EOF

echo "iOS Icons Generated Successfully!"
