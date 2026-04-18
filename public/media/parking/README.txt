[주차] parking — 이미지는 이 폴더(public/media/parking)에 넣으세요.

data.json → "sections" 중 "id": "parking" 인 항목 안에서:

  • 주차장 입구·내부 사진 (최대 3장, items 순서대로)
      blocks → type "parkingGallery" → "items" 배열
      각 항목의 "src" 에 경로
      예: "/media/parking/entrance.jpg", "/media/parking/inside-1.jpg", ...

  • 주차장 약도·지도
      blocks → type "mapPlaceholder" → "imageSrc"
      예: "/media/parking/map.png"
