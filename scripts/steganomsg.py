from PIL import Image
from PIL.PngImagePlugin import PngInfo

INPUT = "public/images/stegano.png"
OUTPUT = "public/images/round_7.png"

HIDDEN_MESSAGE = "ONEPIECEISREALLL!!!"

image = Image.open(INPUT)

metadata = PngInfo()

metadata.add_itxt(
    "Description",
    HIDDEN_MESSAGE,
    lang="eng",
)

metadata.add_itxt(
    "Comment",
    "Memory_07 // ARCHIVE_FRAGMENT",
)

image.save(
    OUTPUT,
    pnginfo=metadata,
)

print("Hidden message embedded successfully.")