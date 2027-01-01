import cv2
import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from paddleocr import PaddleOCR

app = FastAPI()
ocr = PaddleOCR(
    lang="german",
    use_doc_orientation_classify=False,
    use_doc_unwarping=False,
    use_textline_orientation=False,
)

@app.post("/receipts")
def read_receipt(photo: UploadFile = File(...)):
    data = np.frombuffer(photo.file.read(), np.uint8)
    image = cv2.imdecode(data, cv2.IMREAD_COLOR)
    if image is None:
        raise HTTPException(400, "Не удалось прочитать картинку")

    result = ocr.predict(image)[0]
    lines = list(result["rec_texts"])
    print(lines, flush=True)
    return {"lines": lines}
