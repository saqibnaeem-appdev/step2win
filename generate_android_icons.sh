#!/bin/bash
# Generate Android App Icons using sips
# Usage: ./generate_android_icons.sh <source_image_path>

SOURCE=$1
RES_DIR="android/app/src/main/res"

if [ -z "$SOURCE" ]; then
    echo "Usage: $0 <source_image>"
    exit 1
fi

if [ ! -f "$SOURCE" ]; then
    echo "Error: Source image not found at $SOURCE"
    exit 1
fi

# Define sizes for mipmap folders
# mdpi: 48x48
# hdpi: 72x72
# xhdpi: 96x96
# xxhdpi: 144x144
# xxxhdpi: 192x192

echo "Generating Android Icons..."

# mdpi
mkdir -p "$RES_DIR/mipmap-mdpi"
sips -z 48 48 "$SOURCE" --out "$RES_DIR/mipmap-mdpi/ic_launcher.png" > /dev/null
sips -z 48 48 "$SOURCE" --out "$RES_DIR/mipmap-mdpi/ic_launcher_round.png" > /dev/null

# hdpi
mkdir -p "$RES_DIR/mipmap-hdpi"
sips -z 72 72 "$SOURCE" --out "$RES_DIR/mipmap-hdpi/ic_launcher.png" > /dev/null
sips -z 72 72 "$SOURCE" --out "$RES_DIR/mipmap-hdpi/ic_launcher_round.png" > /dev/null

# xhdpi
mkdir -p "$RES_DIR/mipmap-xhdpi"
sips -z 96 96 "$SOURCE" --out "$RES_DIR/mipmap-xhdpi/ic_launcher.png" > /dev/null
sips -z 96 96 "$SOURCE" --out "$RES_DIR/mipmap-xhdpi/ic_launcher_round.png" > /dev/null

# xxhdpi
mkdir -p "$RES_DIR/mipmap-xxhdpi"
sips -z 144 144 "$SOURCE" --out "$RES_DIR/mipmap-xxhdpi/ic_launcher.png" > /dev/null
sips -z 144 144 "$SOURCE" --out "$RES_DIR/mipmap-xxhdpi/ic_launcher_round.png" > /dev/null

# xxxhdpi
mkdir -p "$RES_DIR/mipmap-xxxhdpi"
sips -z 192 192 "$SOURCE" --out "$RES_DIR/mipmap-xxxhdpi/ic_launcher.png" > /dev/null
sips -z 192 192 "$SOURCE" --out "$RES_DIR/mipmap-xxxhdpi/ic_launcher_round.png" > /dev/null

echo "Android Icons Generated Successfully!"
