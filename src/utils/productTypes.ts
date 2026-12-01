import { CategoryId, Product } from '../types';

export type SevenGroupId =
  | 'mice'
  | 'mousepads'
  | 'keyboards-caps'
  | 'headsets'
  | 'speakers'
  | 'mics'
  | 'desk-cables';

export interface SevenGroupMeta {
  id: SevenGroupId;
  labelTh: string;
  labelEn: string;
  descriptionTh: string;
  accent: string;
  topBestsellerIds: string[];
}

export function isMousepadProduct(product: Product): boolean {
  if (product.category !== CategoryId.MiceAndPads) return false;
  return /mousepad|mouse pad|desk mat|desk-mat|powerplay|g840|g640|gigantus|atlas tempered|elements (ice|fire)|stitch cloth|qck|artisan|pulsefire mat|fury s|moonstone|scabbard/i.test(
    `${product.id} ${product.name}`
  );
}

export function getAudioSubType(product: Product): 'headsets' | 'speakers' | 'mics' {
  const haystack = `${product.id} ${product.name}`;
  if (
    /microphone|\bmic\b|quadcast|duocast|solocast|yeti|seiren|alias|quantum stream|carnyx|strix-magnus|strix magnus/i.test(
      haystack
    )
  ) {
    return 'mics';
  }
  if (
    /speaker|soundbar|subwoofer|pebble|stage se|stage air|katana|\bgs3\b|leviathan|nommo|arena [37]|g560|\bg2000\b|\bmr4\b|r1280|r1700|g1500|g5000|\bm60\b|\bqr65\b|z906|z623|z407|z313|z207|z150|quantum duo/i.test(
      haystack
    )
  ) {
    return 'speakers';
  }
  return 'headsets';
}

export function getProductSevenGroupId(product: Product): SevenGroupId {
  if (product.category === CategoryId.MiceAndPads) {
    return isMousepadProduct(product) ? 'mousepads' : 'mice';
  }
  if (product.category === CategoryId.KeyboardsAndCaps) {
    return 'keyboards-caps';
  }
  if (product.category === CategoryId.AudioAndMics) {
    return getAudioSubType(product);
  }
  return 'desk-cables';
}

export const SEVEN_PRODUCT_GROUPS: SevenGroupMeta[] = [
  {
    id: 'mice',
    labelTh: 'เมาส์',
    labelEn: 'Gaming & Wireless Mice',
    descriptionTh: 'เมาส์เกมมิ่งไร้สายน้ำหนักเบา เซ็นเซอร์ระดับ Esports และเมาส์ทำงาน Ergonomic',
    accent: '#00E5FF',
    topBestsellerIds: [
      'logitech-g-pro-x-superlight-2',
      'razer-viper-v3-pro',
      'razer-deathadder-v3-pro',
      'logitech-mx-master-3s',
      'glorious-model-o-2-pro',
    ],
  },
  {
    id: 'mousepads',
    labelTh: 'แผ่นรองเมาส์',
    labelEn: 'Gaming Mousepads & Glass Pads',
    descriptionTh: 'แผ่นรองเมาส์สาย Speed, Control, แผ่นกระจก Tempered Glass และขนาด XXL เต็มโต๊ะ',
    accent: '#D6B45A',
    topBestsellerIds: [
      'artisan-ninja-fx-hien-soft',
      'steelseries-qck-prism-cloth-xl',
      'logitech-g840-xl',
      'razer-atlas-tempered-glass',
      'asus-rog-scabbard-ii-xxl',
    ],
  },
  {
    id: 'keyboards-caps',
    labelTh: 'คีย์บอร์ดและปุ่มกด',
    labelEn: 'Keyboards & Keycaps',
    descriptionTh: 'คีย์บอร์ดเมคานิคอลไร้สาย 60%–100% รองรับ QMK/VIA และชุดคีย์แคป PBT คุณภาพสูง',
    accent: '#FF6B35',
    topBestsellerIds: [
      'keychron-k2-max',
      'keychron-q1-max',
      'steelseries-apex-pro-tkl-gen-3',
      'steelseries-prismcaps-pbt',
      'keychron-double-shot-pbt-keycaps',
    ],
  },
  {
    id: 'headsets',
    labelTh: 'หูฟัง',
    labelEn: 'Gaming & Studio Headsets',
    descriptionTh: 'หูฟังเกมมิ่งไร้สาย 2.4GHz หูฟังมีสาย 3D Spatial Audio และหูฟังตัดเสียงรบกวน ANC',
    accent: '#D946EF',
    topBestsellerIds: [
      'hyperx-cloud-iii-wired',
      'hyperx-cloud-iii-wireless',
      'steelseries-arctis-nova-pro-wireless',
      'logitech-g-pro-x-2-lightspeed',
      'asus-rog-delta-ii',
    ],
  },
  {
    id: 'speakers',
    labelTh: 'ลำโพง',
    labelEn: 'Desktop Speakers & Soundbars',
    descriptionTh: 'ลำโพงตั้งโต๊ะ 2.0 / 2.1 ซาวด์บาร์เกมมิ่ง RGB และลำโพงสตูดิโอมอนิเตอร์',
    accent: '#2196F3',
    topBestsellerIds: [
      'creative-pebble-pro',
      'edifier-mr4-studio-monitors',
      'edifier-qr65',
      'razer-leviathan-v2-x',
      'steelseries-arena-7-speakers',
    ],
  },
  {
    id: 'mics',
    labelTh: 'ไมโครโฟน',
    labelEn: 'Streaming & Studio Microphones',
    descriptionTh: 'ไมโครโฟน Condenser USB และ XLR สำหรับสตรีมเมอร์ พอดแคสต์ และประชุมออนไลน์',
    accent: '#10B981',
    topBestsellerIds: [
      'hyperx-quadcast-s',
      'hyperx-duocast-rgb',
      'hyperx-solocast',
      'steelseries-alias-usb-mic',
      'asus-rog-carnyx',
    ],
  },
  {
    id: 'desk-cables',
    labelTh: 'อุปกรณ์จัดโต๊ะคอมและสายเชื่อมต่อ',
    labelEn: 'Desk Setup, Hubs & Cables',
    descriptionTh: 'โคมไฟติดจอ ขาจับจอ Stream Deck USB-C Hub หัวชาร์จ GaN และสาย HDMI/LAN/USB-C ความเร็วสูง',
    accent: '#FFD54F',
    topBestsellerIds: [
      'benq-screenbar-halo-2',
      'ergotron-lx-monitor-arm',
      'elgato-stream-deck-mk2',
      'ugreen-hdmi-21-cable-2m',
      'ugreen-240w-usbc-cable-2m',
    ],
  },
];
