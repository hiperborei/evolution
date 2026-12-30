// ===== Игра в игре: таблица химических элементов =====
// Металлический метеорит приносит один случайный элемент. Коллекция общая для обеих планет.
{
const SYM="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const RU="Водород Гелий Литий Бериллий Бор Углерод Азот Кислород Фтор Неон Натрий Магний Алюминий Кремний Фосфор Сера Хлор Аргон Калий Кальций Скандий Титан Ванадий Хром Марганец Железо Кобальт Никель Медь Цинк Галлий Германий Мышьяк Селен Бром Криптон Рубидий Стронций Иттрий Цирконий Ниобий Молибден Технеций Рутений Родий Палладий Серебро Кадмий Индий Олово Сурьма Теллур Иод Ксенон Цезий Барий Лантан Церий Празеодим Неодим Прометий Самарий Европий Гадолиний Тербий Диспрозий Гольмий Эрбий Тулий Иттербий Лютеций Гафний Тантал Вольфрам Рений Осмий Иридий Платина Золото Ртуть Таллий Свинец Висмут Полоний Астат Радон Франций Радий Актиний Торий Протактиний Уран Нептуний Плутоний Америций Кюрий Берклий Калифорний Эйнштейний Фермий Менделевий Нобелий Лоуренсий Резерфордий Дубний Сиборгий Борий Хассий Мейтнерий Дармштадтий Рентгений Коперниций Нихоний Флеровий Московий Ливерморий Теннессин Оганесон".split(" ");
const EN="Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson".split(" ");
// название таблицы | вы получили | задание
const TX={ru:"Химические элементы|Вы получили|Соберите всю таблицу: +3% к развитию навсегда",en:"Chemical elements|You found|Collect the whole table: +3% growth forever",no:"Grunnstoffer|Du fant|Samle hele tabellen: +3 % vekst for alltid",et:"Keemilised elemendid|Sa said|Kogu kogu tabel: +3% arengut igaveseks",uk:"Хімічні елементи|Ви отримали|Зберіть усю таблицю: +3% назавжди",pl:"Pierwiastki|Zdobyto|Zbierz całą tablicę: +3% na zawsze",ja:"元素|入手しました|全部集めると成長が永久に+3%"};
const tx=i=>(TX[S.lang]||TX.en).split("|")[i],name=z=>(S.lang==="ru"?RU:EN)[z-1];
// Шансы (веса): до железа 25, дальше 20, 15, 10, 5
const weight=z=>z<=26?25:z<=49?20:z<=72?15:z<=95?10:5;
let got={},fresh=0;try{got=JSON.parse(localStorage.getItem("evo_el"))||{}}catch(e){}
const count=()=>Object.keys(got).length,bonus=()=>window.elBonus=count()===118?3:0;bonus();
function drop(){let r=Math.random()*SYM.reduce((a,_,i)=>a+weight(i+1),0),z=1;while((r-=weight(z))>=0&&z<118)z++;
fresh=got[z]?0:z;got[z]=(got[z]||0)+1;try{localStorage.setItem("evo_el",JSON.stringify(got))}catch(e){}bonus();
toast(tx(1)+": "+name(z)+" "+SYM[z-1]+", №"+z+". "+tx(2)+" ("+count()+"/118)")}
function toast(t){const d=el("div",t);d.style.cssText="position:fixed;left:12px;right:12px;bottom:20px;z-index:15;padding:12px;border-radius:12px;background:var(--row);border:2px solid #ffd54a;text-align:center";d.onclick=show;document.body.append(d);setTimeout(()=>d.remove(),4500)}
// место элемента в таблице: [строка, столбец]
const pos=z=>z===1?[1,1]:z===2?[1,18]:z<=4?[2,z-2]:z<=10?[2,z+8]:z<=12?[3,z-10]:z<=18?[3,z]:z<=36?[4,z-18]:z<=54?[5,z-36]:z<=56?[6,z-54]:z<=71?[8,z-54]:z<=86?[6,z-68]:z<=88?[7,z-86]:z<=103?[9,z-86]:[7,z-100];
function show(){popup(tx(0)+" "+count()+"/118");win.style.maxWidth="780px";
const wrap=el("div"),g=el("div");wrap.style.overflowX="auto";g.style.cssText="display:grid;grid-template-columns:repeat(18,38px);gap:2px";
SYM.forEach((s,i)=>{const z=i+1,[r,c]=pos(z),n=got[z]||0,d=el("div");d.style.cssText="grid-row:"+r+";grid-column:"+c+";border-radius:5px;font-size:9px;line-height:1.1;padding:2px 0;text-align:center;border:1px solid "+(n?"var(--c1);background:var(--glow)":"#8884;color:#888");
d.title=name(z);d.innerHTML=z+"<br><b style='font-size:14px'>"+s+"</b><br>"+(n?"×"+n:"·");
if(z===fresh){fresh=0;d.animate([{background:"#ffd54a",transform:"scale(1.4)"},{background:"#ffd54a",transform:"scale(1)"}],1000)}g.append(d)});
wrap.append(g);win.append(el("p",tx(2)),wrap,closer())}
const b=el("button","⚛️",show);b.setAttribute("aria-label","Elements");$("bar").append(b);
$("ore").addEventListener("click",drop);
}
