# 회중 안내 웹페이지 (Next.js)

이 프로젝트는 먼 지역에서 서울로 오는 참석자에게 집회·주차·봉사·기타 정보를 링크 하나로 안내하기 위한 템플릿입니다.

탭(소개·집회·주차·봉사·기타)으로 나뉜 **한 페이지 안내 사이트**입니다. 문구·연락처·이미지 경로는 대부분 `public/data.json` 한 파일에서 바꿀 수 있습니다.

## 빠른 시작

- 도메인 연결 + 운영 메모: `public/사이트-운영-메모.txt`
- 사용자 최소 절차: `public/사용자-할일.txt`
- 초보용 10줄 요약: `PLSREADME-SHORT.txt`
- 상세 이미지/줄번호 가이드: `public/GUIDE.txt`
- 파일 맵/수정 위치 한눈 가이드: `PLSREADME.txt`

---

## 다른 지역에서 템플릿으로 쓸 때 (역할 나누기)

- **배포자(당신)**: `public/data.template.json`을 복사해 내용을 채운 뒤, 완성된 JSON **파일 전체**를 전달합니다.
- **사용자(다른 지역)**: GitHub 웹에서 `public/data.json`만 연필로 열어 **전체 붙여넣기** 후 저장합니다. 자세한 순서는 `public/사용자-할일.txt`를 보면 됩니다.

---

## 다른 지역에서 템플릿으로 사용하게 하려면

1. **저장소 복사**  
   GitHub에서 이 프로젝트를 **Fork** 하거나, **Use this template**(템플릿으로 사용)이 켜져 있다면 그걸로 새 저장소를 만듭니다.

2. **문구·탭 내용**  
   처음부터 쓸 때는 `public/data.template.json`을 복사해 `data.json`으로 두고 값만 바꿔도 됩니다. `site`(제목·환영·연락처 등), `sections`(각 탭 본문), `statsGrid`의 `value`처럼 **숫자·문장은 모두 이 파일에서** 고칩니다. 헤더 왼쪽 문구, 푸터「연락 담당자」줄, Wi-Fi 라벨, 주차 빈칸 힌트 등은 `site.ui`에서 바꿉니다. `ui` 블록을 통째로 빼면 앱 기본 한국어가 씁니다.

3. **이미지**  
   `public/media/<탭 id>/` 아래에 파일을 두고, `data.json`의 `src` / `imageSrc`에  
   `"/media/폴더/파일명.jpg"` 형식으로 적습니다. (`public`은 경로에 넣지 않습니다.)

4. **로컬에서 미리보기**

   ```bash
   npm install
   npm run dev
   ```

   브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

5. **배포**  
   Vercel·Netlify 등에 GitHub 저장소를 연결해 빌드·배포하면 됩니다. (Next.js 16 기준)

6. **GitHub에서만 편집하는 방법**  
   이미지 업로드와 `data.json` 수정 절차는 `public/GUIDE.txt`에 적어 두었습니다. 줄 번호는 예시이므로, 에디터에서 `id`나 문구로 검색하는 편이 안전합니다.

---

## 기술 스택

- [Next.js](https://nextjs.org) (App Router)
- TypeScript, Tailwind CSS

브라우저 탭 제목·설명(meta)은 빌드 시 `public/data.json`의 `site.campaignTitle`, `site.headerDescription`을 읽어 반영합니다.

---

## create-next-app 기본 안내

개발 서버:

```bash
npm run dev
```

Next.js 문서: [https://nextjs.org/docs](https://nextjs.org/docs)
