# Password Master - Dukumentiga Mashruuca

**Magaca Ardayga:** [Ibraahim Dahir Muuse]  
**ID:** [C6240166]  

## 1. Ciwaanka Mashruuca
**Password Master** (Hubiyaha Awoodda Furaha Sirta ah)

## 2. Sharaxaada Dhibaatada (Problem Statement)
Furayaasha sirta ah (Passwords) ee daciifka ah waa qatar weyn oo xaga amniga ah. Dadka badanaa waxay si ula-kac la'aan ah u sameystaan furayaal fudud oo la qiyaasi karo ama la jabsan karo. Mashruucan wuxuu dadka ka caawinayaa inay sameystaan furayaal adag isagoo siinaya warbixin iyo talooyin toos ah (real-time feedback), taasoo sare u qaadeysa amniga akoonadooda.

## 3. Astaamaha (Features)
- **Falanqeynta Awoodda Tooska ah**: Isla markii aad qoraysid ayuu kuu sheegayaa inuu furahaagu yahay (Daciif, Dhexdhexaad, ama Adag).
- **Talooyin Caqli-gal ah**: Wuxuu ku siinayaa talooyin gaar ah (tusaale: "Kudar number", "Kudar calaamad") si loo xoojiyo furaha.
- **Muuqaal Fal-celis ah**: "Progress bar" midabkiisa iyo dhererkiisa isbadalayo iyadoo loo eegayo awoodda furaha.
- **Qaris/Muujin**: Astaanta isha (eye icon) ayaa kuu ogolaaneysa inaad aragto ama qariso waxa aad qortay.
- **Keydinta Furayaasha**: Isticmaaluhu wuxuu keydsan karaa furayaasha uu sameystay (waxaa lagu keydinayaa LocalStorage).
- **Habka Habeenkii/Maalintii (Day/Night Mode)**: Nashqad 'Premium' ah oo leh qaab Dahabi/Bulbuul ah (Day) iyo Madow (Night).
- **Ku-shaqeynta Aaladaha Kala duwan (Responsive)**: Wuxuu si fiican ugu shaqeynayaa Mobile-ka, Tablet-ka, iyo Computer-ka.

## 4. Tiknoolajiyada La Isticmaalay
- **HTML5**: Dhismaha iyo qaabeynta bogga.
- **CSS3**: Qurxinta, oo ay ku jiraan Flexbox, Variables, Gradients, iyo saameynta "Glassmorphism".
- **JavaScript (ES6+)**: Shaqada, maamulka DOM-ka, dhageysiga dhacdooyinka (Events), iyo LocalStorage.

## 5. Sida Loo Isticmaalo
1.  **Qor Fure**: Geli fure (password) meesha loogu talo galay.
2.  **Fiiri Talooyinka**: La soco "Progress bar-ka" iyo qoraalka talooyinka ee hoose.
3.  **Hagaaji**: Kudar calaamado (!@#), numbero (123), ama xarfo waaweyn ilaa uu cagaar noqdo (Strong).
4.  **Muuji/Qari**: Guji astaanta "Isha" si aad u aragto furahaaga.
5.  **Keydi**: Guji "Save Password" si aad u keydisato liiskaaga.
6.  **Badal Muuqaalka**: Guji astaanta Dayaxa/Qorraxda si aad u kala doorato qaabka Habeenkii ama Maalintii.

## 6. Fikradaha Farsamo ee La Muujiyay (Technical Concepts)
- **DOM Manipulation**: Abuurista liiska furayaasha iyo badalida midabada si toos ah.
- **Event Handling**: Dhageysiga marka wax la qorayo (`keyup`), marka la gujiyo (`click`), iyo foomka (`submit`).
- **RegEx (Regular Expressions)**: Waxaa loo isticmaalay in lagu ogaado numberada `/\d/` iyo calaamadaha `/[^A-Za-z0-9]/`.
- **LocalStorage**: Xogta waa la keydinayaa si aysan u lumin marka bogga la "refresh" gareeyo.
