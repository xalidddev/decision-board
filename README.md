# Decision Board

Sual yaradıb seçimləri müqayisə etmək üçün sadə tətbiq.

## Linklər
- Canlı demo: https://decision-board-mu.vercel.app/
- GitHub: https://github.com/xalidddev/decision-board
- Demo video: https://decision-board-mu.vercel.app/Decision_Board_Demo.mp4

## Texnologiyalar
React, Vite, Tailwind CSS v4, localStorage

## Funksiyalar
- Decision yaratmaq, redaktə etmək, silmək, aralarında keçid
- Seçim əlavə etmək, redaktə etmək, silmək
- Seçim etmək və nəticəni faizlə görmək
- Data səhifə yenilənəndə qorunur
- Empty state, validasiya, dark mode, animasiya

## İşə salma
```bash
npm install
npm run dev
```

## Texniki qərarlar
- State `App.jsx`-dədir, əlavə state kitabxanasına ehtiyac yoxdur.
- Faizlər saxlanmır, `count` dəyərlərindən hesablanır.
- Margin və padding istifadə olunmur: məsafələr flex, gap, w/h ilə verilir.
- Progress bar SVG-dir, buna görə `style={{}}` lazım olmur.

## Təkrar klik həlli
Seçimin üstünə klik yalnız onu işarələyir, say artmır. Say `Choose` düyməsi ilə artır.
Seçim artıq son seçimdirsə, düymə deaktiv olur və funksiya daxilində də yoxlanılır,
ona görə sürətli ikiqat klik ikinci dəfə sayılmır.

Faiz hər seçimin seçim tarixçəsindəki payını göstərir. İstifadəçi A, B, A seçərsə,
bunlar üç ayrı qərar dəyişikliyi sayılır. Yuvarlaqlaşdırmaya görə cəm 99% və ya 101% ola bilər.



