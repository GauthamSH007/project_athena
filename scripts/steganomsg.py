from PIL import Image
import piexif

INPUT = "public/images/Mem07og.jpg"
OUTPUT = "public/images/Mem07.jpg"

image = Image.open(INPUT)

# -------------------------
# BASIC IMAGE METADATA
# -------------------------

zeroth_ifd = {
    piexif.ImageIFD.Make: "Canon",
    piexif.ImageIFD.Model: "PIECE",          # Camera
    piexif.ImageIFD.Software: "REAL",        # Software
    piexif.ImageIFD.Artist: "ONE",           # Author
    piexif.ImageIFD.ImageDescription: "IS",  # Decoder reads this as Comment
}

# -------------------------
# EXIF METADATA
# -------------------------

exif_ifd = {
    piexif.ExifIFD.LensMake: "Canon",
    piexif.ExifIFD.LensModel: "EF 24-70mm f/2.8L II USM",
    piexif.ExifIFD.DateTimeOriginal: "2026:07:20 18:32:15",
    piexif.ExifIFD.DateTimeDigitized: "2026:07:20 18:32:15",
}

# -------------------------
# GPS METADATA
# (13.0827°N, 80.2707°E)
# -------------------------

gps_ifd = {
    piexif.GPSIFD.GPSLatitudeRef: "N",
    piexif.GPSIFD.GPSLatitude: (
        (13, 1),
        (4, 1),
        (58, 100),
    ),

    piexif.GPSIFD.GPSLongitudeRef: "E",
    piexif.GPSIFD.GPSLongitude: (
        (80, 1),
        (16, 1),
        (14, 100),
    ),
}

# -------------------------
# BUILD EXIF
# -------------------------

exif_dict = {
    "0th": zeroth_ifd,
    "Exif": exif_ifd,
    "GPS": gps_ifd,
    "1st": {},
    "thumbnail": None,
}

exif_bytes = piexif.dump(exif_dict)

image.save(
    OUTPUT,
    exif=exif_bytes,
    quality=100,
)

print("Round 7 metadata embedded successfully.")