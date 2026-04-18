[봉사] service — 이미지는 이 폴더(public/media/service)에 넣으세요.

data.json → "sections" 중 "id": "service" 인 항목 안에서
(type "subsection" 안의 children 순서를 열어 확인하세요):

  • 봉사 마련표
      variant "serviceTable" 인 imagePlaceholder → "src"
      예: "/media/service/schedule.jpg"

  • 모임 장소 사진
      variant "servicePlace" 인 imagePlaceholder → "src"
      예: "/media/service/meeting-place.jpg"

  • 남부회중 구역 지도
      variant "regionMap" 인 imagePlaceholder → "src"
      예: "/media/service/region-map.jpg"

  • 전시대 위치
      variant "standMap" 인 imagePlaceholder → "src"
      예: "/media/service/stand-location.jpg"
