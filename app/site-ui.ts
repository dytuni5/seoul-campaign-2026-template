export type SiteUiStrings = {
  headerKicker?: string;
  headerLoadingTitle?: string;
  navAria?: string;
  navLoading?: string;
  contentLoading?: string;
  emptySections?: string;
  retryButton?: string;
  shareNoteAria?: string;
  contactPrefix?: string;
  contactNameSuffix?: string;
  dataLoadFailed?: string;
  errorUnknown?: string;
  welcomeHeroAria?: string;
  welcomeHeroImgAlt?: string;
  groupPhotoPlaceholder?: string;
  wifiSsidLabel?: string;
  wifiPasswordLabel?: string;
  parkingPhotoHint?: string;
  parkingSwipeHint?: string;
  parkingSliderAria?: string;
  photoSlotAriaTemplate?: string;
  mapPlaceholderAria?: string;
  restaurantWalkBadge?: string;
  serviceSectionAria?: string;
  etcSectionAria?: string;
};

export type SiteUi = Required<SiteUiStrings>;

const DEFAULT_SITE_UI: SiteUi = {
  headerKicker: "안내 페이지",
  headerLoadingTitle: "안내를 불러오는 중입니다",
  navAria: "페이지 전환",
  navLoading: "목차 불러오는 중…",
  contentLoading: "콘텐츠를 불러오는 중입니다…",
  emptySections:
    "표시할 섹션이 없습니다. public/data.json의 sections 항목을 확인해 주세요.",
  retryButton: "다시 시도",
  shareNoteAria: "링크 공유 관련 안내",
  contactPrefix: "연락 담당자:",
  contactNameSuffix: "형제",
  dataLoadFailed: "데이터를 불러오지 못했습니다 ({status})",
  errorUnknown: "알 수 없는 오류",
  welcomeHeroAria: "환영 이미지 영역",
  welcomeHeroImgAlt: "환영 이미지",
  groupPhotoPlaceholder: "회중 성원 사진",
  wifiSsidLabel: "Wi-Fi 이름",
  wifiPasswordLabel: "비밀번호",
  parkingPhotoHint: "사진 삽입",
  parkingSwipeHint: "좌우로 넘겨 보세요",
  parkingSliderAria: "주차장 사진 슬라이더",
  photoSlotAriaTemplate: "{label} 사진 자리",
  mapPlaceholderAria: "주차장 약도 또는 지도 이미지 자리",
  restaurantWalkBadge: "도보",
  serviceSectionAria: "봉사 안내",
  etcSectionAria: "기타 안내",
};

export function mergeSiteUi(partial?: SiteUiStrings): SiteUi {
  return { ...DEFAULT_SITE_UI, ...partial };
}

export function photoSlotAria(ui: SiteUi, label: string): string {
  return ui.photoSlotAriaTemplate.replace(/\{label\}/g, label);
}
