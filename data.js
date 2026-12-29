// name per language, latitude, longitude (approximate town centres)
export const T=[
['Lal Chowk, Srinagar','لال چوک، سرینگر',34.0716,74.8097],
['Ganderbal','گاندربل',34.227,74.775],
['Bandipora','بانڈی پورہ',34.418,74.643],
['Kupwara','کپوارہ',34.526,74.255],
['Baramulla','بارہمولہ',34.198,74.364],
['Budgam','بڈگام',34.015,74.722],
['Pulwama','پلوامہ',33.874,74.899],
['Shopian','شوپیان',33.716,74.834],
['Kulgam','کولگام',33.645,75.019],
['Anantnag','اننت ناگ',33.731,75.149]];
// Simplified links between towns (offline fallback, not surveyed road shapes)
export const R=[[0,1],[1,2],[2,4],[4,3],[3,2],[4,0],[0,5],[5,6],[0,6],[6,7],[7,8],[8,9],[9,6]];
export const L={
en:{story:"Grandfather Rasool's map of old stories is torn into ten pages. Zoon sets out to bring them home.",go:'Start',goal:'Go to',page:'Pages',time:'Seconds',chase:'Catch Samad’s jeep!',win:'All ten pages are home.',late:'Too slow. Try again.'},
ur:{story:'دادا رسول کا پرانی کہانیوں والا نقشہ دس ورقوں میں بکھر گیا ہے۔ زون انہیں گھر لانے نکلتی ہے۔',go:'شروع کریں',goal:'یہاں جائیں',page:'ورق',time:'سیکنڈ',chase:'صمد کی جیپ پکڑیں!',win:'دسوں ورق گھر آ گئے۔',late:'دیر ہو گئی۔ دوبارہ کوشش کریں۔'},
ks:{story:'بَب رسولُن پرانین کَتھن ہُنٛد نقشہ چھُ دَہن ورقن منٛز ژٹنہٕ آمُت۔ زوٗن چھےٚ تِم گَرٕ اننہِ درٛامٕژ۔',go:'شروٗع کٔرِو',goal:'یوٚت گژھِو',page:'ورق',time:'سیکنڈ',chase:'صمدٕنۍ جیپ رٔٹِو!',win:'دَشوَے ورق واتۍ گَرٕ۔',late:'ژیٖر گوٚو۔ بیٚیہِ کٔرِو کوٗشِش۔'}};
