import airpods4Img from '../Asset/airpods-4.png';
import airpodsMaxSilverImg from '../Asset/airpods-max-silver.png';
import airtag1Img from '../Asset/airtag-1.png';
import apple20w1Img from '../Asset/apple-20w-1.png';
import beatsFlexBlackImg from '../Asset/beats-flex-black.png';
import belkinReal1Img from '../Asset/belkin-real-1.png';
import book4PressImg from '../Asset/book4-press.png';
import dellXpsMainImg from '../Asset/dell-xps-main.png';
import echoPlus1Img from '../Asset/echo-plus-1.png';
import homepodMiniSgImg from '../Asset/homepod-mini-sg.png';
import hpSpectreCleanImg from '../Asset/hp-spectre-clean.png';
import ipadMiniSgImg from '../Asset/ipad-mini-sg.png';
import iphone12CaseBlackImg from '../Asset/iphone12-case-black.png';
import iphone13proGraphiteImg from '../Asset/iphone13pro-graphite.png';
import laFerrari2Img from '../Asset/la-ferrari-2.png';
import magsafeBat1Img from '../Asset/magsafe-bat-1.png';
import matebookXMainImg from '../Asset/matebook-x-main.png';
import mbp14BlackImg from '../Asset/mbp14-black.png';
import mx3sGraphiteImg from '../Asset/mx3s-graphite.png';
import np2DarkImg from '../Asset/np2-dark.png';
import op13Off4Img from '../Asset/op13-off-4.png';
import rogG161Img from '../Asset/rog-g16-1.png';
import s25uPressImg from '../Asset/s25u-press.png';
import samsung45wImg from '../Asset/samsung-45w.png';
import tabs8p1Img from '../Asset/tabs8p-1.png';
import watchS41Img from '../Asset/watch-s4-1.png';
import yoga920HingeImg from '../Asset/yoga-920-hinge.png';
import zenbookDuoStudioImg from '../Asset/zenbook-duo-studio.png';

export const ASSET_BY_ID = {
  'airpods-4': airpods4Img,
  airpods: airpods4Img,
  'airpods-max': airpodsMaxSilverImg,
  'airtag-1': airtag1Img,
  airtag: airtag1Img,
  'apple-20w': apple20w1Img,
  'apple-20w-charger': apple20w1Img,
  'beats-flex': beatsFlexBlackImg,
  'belkin-3-in-1': belkinReal1Img,
  'belkin-charge-pro': belkinReal1Img,
  'galaxy-book4': book4PressImg,
  'galaxy-book4-ultra': book4PressImg,
  'book4-ultra': book4PressImg,
  'dell-xps-13': dellXpsMainImg,
  'dell-xps': dellXpsMainImg,
  'echo-plus': echoPlus1Img,
  'homepod-mini': homepodMiniSgImg,
  'hp-spectre-x360': hpSpectreCleanImg,
  'hp-spectre-x360-14': hpSpectreCleanImg,
  'ipad-mini': ipadMiniSgImg,
  'iphone-12-case': iphone12CaseBlackImg,
  'iphone-13-pro': iphone13proGraphiteImg,
  'ferrari-h95': laFerrari2Img,
  'magsafe-battery': magsafeBat1Img,
  'matebook-x-pro': matebookXMainImg,
  'matebook-x': matebookXMainImg,
  'macbook-pro-14': mbp14BlackImg,
  'mbp-14': mbp14BlackImg,
  'mx-master-3s': mx3sGraphiteImg,
  'nothing-phone-2': np2DarkImg,
  'oneplus-13': op13Off4Img,
  'rog-zephyrus-g16': rogG161Img,
  'zephyrus-g16': rogG161Img,
  'galaxy-s25-ultra': s25uPressImg,
  's25-ultra': s25uPressImg,
  'samsung-45w': samsung45wImg,
  'samsung-45w-charger': samsung45wImg,
  'galaxy-tab-s8-plus': tabs8p1Img,
  'tab-s8-plus': tabs8p1Img,
  'apple-watch-4': watchS41Img,
  'watch-s4': watchS41Img,
  'yoga-920': yoga920HingeImg,
  'lenovo-yoga-920': yoga920HingeImg,
  'zenbook-duo': zenbookDuoStudioImg,
  'zenbook-duo-studio': zenbookDuoStudioImg,
};

export const ASSET_BY_CATEGORY = {
  phones: iphone13proGraphiteImg,
  laptops: mbp14BlackImg,
  tablets: ipadMiniSgImg,
  audio: airpodsMaxSilverImg,
  wearables: watchS41Img,
  accessories: magsafeBat1Img,
};

const ASSET_BY_KEYWORD = [
  ['airpods-max', airpodsMaxSilverImg],
  ['airpods max', airpodsMaxSilverImg],
  ['airpods', airpods4Img],
  ['airtag', airtag1Img],
  ['20w', apple20w1Img],
  ['beats', beatsFlexBlackImg],
  ['belkin', belkinReal1Img],
  ['book4', book4PressImg],
  ['book 4', book4PressImg],
  ['xps', dellXpsMainImg],
  ['echo', echoPlus1Img],
  ['homepod', homepodMiniSgImg],
  ['spectre', hpSpectreCleanImg],
  ['ipad', ipadMiniSgImg],
  ['case', iphone12CaseBlackImg],
  ['13-pro', iphone13proGraphiteImg],
  ['13 pro', iphone13proGraphiteImg],
  ['ferrari', laFerrari2Img],
  ['magsafe', magsafeBat1Img],
  ['matebook', matebookXMainImg],
  ['macbook', mbp14BlackImg],
  ['mbp', mbp14BlackImg],
  ['mx-master', mx3sGraphiteImg],
  ['mx master', mx3sGraphiteImg],
  ['nothing', np2DarkImg],
  ['oneplus', op13Off4Img],
  ['rog', rogG161Img],
  ['zephyrus', rogG161Img],
  ['s25', s25uPressImg],
  ['45w', samsung45wImg],
  ['tab-s8', tabs8p1Img],
  ['tab s8', tabs8p1Img],
  ['watch', watchS41Img],
  ['yoga', yoga920HingeImg],
  ['zenbook', zenbookDuoStudioImg],
];

export function resolveProductAsset(item) {
  if (!item) return '';
  const keys = [item.baseId, item.id].filter(Boolean);
  for (const k of keys) {
    if (ASSET_BY_ID[k]) return ASSET_BY_ID[k];
  }
  const haystack = `${item.id || ''} ${item.baseId || ''} ${item.name || ''} ${item.image || ''}`.toLowerCase();
  const matched = ASSET_BY_KEYWORD.find(([kw]) => haystack.includes(kw));
  if (matched) return matched[1];
  return ASSET_BY_CATEGORY[item.category] || item.image || '';
}
