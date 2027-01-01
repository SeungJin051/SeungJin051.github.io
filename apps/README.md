# SeungJin051 Apps — Public Support & Privacy Hub

소스 코드 저장소는 Private으로 유지하면서, 모든 iOS/iPadOS 앱의 **지원 페이지(Support URL)**와 **개인정보 처리방침(Privacy Policy URL)**을 GitHub Pages로 통합 호스팅하는 공용 문서 저장소입니다.

## Live URLs

- **전체 앱 허브:** https://seungjin051.github.io/apps/
- **TapHide 지원:** https://seungjin051.github.io/apps/taphide/
- **TapHide 개인정보 처리방침:** https://seungjin051.github.io/apps/taphide/privacy/
- **아이모아 (Aimoa) 지원:** https://seungjin051.github.io/apps/aimoa/
- **아이모아 (Aimoa) 개인정보 처리방침:** https://seungjin051.github.io/apps/aimoa/privacy/
- **아이모아 (Aimoa) 이용약관 (EULA):** https://seungjin051.github.io/apps/aimoa/terms/
- **대리미 (Daerimi) 지원:** https://seungjin051.github.io/apps/daerimi/
- **대리미 (Daerimi) 개인정보 처리방침:** https://seungjin051.github.io/apps/daerimi/privacy/
- **대리미 (Daerimi) 이용약관:** https://seungjin051.github.io/apps/daerimi/terms/
- **동리미 (Donglimi) 지원:** https://seungjin051.github.io/apps/donglimi/
- **동리미 (Donglimi) 개인정보 처리방침:** https://seungjin051.github.io/apps/donglimi/privacy/
- **동리미 (Donglimi) 이용약관:** https://seungjin051.github.io/apps/donglimi/terms/
- **공용 문의 / 버그 제보:** https://github.com/SeungJin051/SeungJin051.github.io/issues

## 새 앱 추가 방법 (1분)

1. `_template/` 폴더를 새 앱 슬러그 이름으로 복사합니다 (예: `cp -r _template my-next-app`).
2. `my-next-app/index.html`과 `my-next-app/privacy/index.html`의 앱 이름·FAQ·개인정보 처리방침을 수정합니다.
3. 루트 `index.html`에 새 앱 카드를 추가하고 `main` 브랜치에 푸시합니다.
4. App Store Connect에 아래 주소를 입력합니다:
   - Support URL: `https://seungjin051.github.io/apps/my-next-app/`
   - Privacy Policy URL: `https://seungjin051.github.io/apps/my-next-app/privacy/`
