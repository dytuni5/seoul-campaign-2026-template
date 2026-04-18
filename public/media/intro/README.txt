[소개] intro — 이미지는 이 폴더(public/media/intro)에 넣으세요.

data.json → "sections" 중 "id": "intro" 인 항목 안에서:

  • 환영 영역 배경
      blocks → type "welcomeHero" → "imageSrc"
      예: "/media/intro/welcome-bg.jpg"

  • 회중 성원 사진
      blocks → type "imagePlaceholder" 이고 variant "groupPhoto" → "src"
      예: "/media/intro/group-photo.jpg"
