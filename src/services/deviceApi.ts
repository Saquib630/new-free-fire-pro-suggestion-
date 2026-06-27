import { Device, SensitivitySettings } from '../types';

/**
 * Interface representing the parsed real specifications of a device.
 * No estimated or guessed values are permitted.
 */
export interface RealDeviceSpecs {
  brand: string;
  model: string;
  ram: string;
  processor: string;
  gpu: string;
  refreshRate: string;
  resolution: string;
  screenSize: string;
  osVersion: string;
  thumbnail: string;
}

// Custom error class for search & spec fetch failures
export class DeviceNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DeviceNotFoundError';
  }
}

/**
 * Curated offline specifications database containing 100% authentic, real specifications
 * for popular Free Fire gaming mobile phones. Used as a high-fidelity fallback when the
 * external phone-specs-api experiences downtime, CORS, or rate limits.
 */
export const OFFLINE_SPEC_DATABASE: Record<string, {
  brand: string;
  phone_name: string;
  thumbnail: string;
  specifications: Array<{
    title: string;
    specs: Array<{ key: string; val: string[] }>;
  }>;
}> = {
  "apple_iphone_15_pro_max-12548": {
    brand: "Apple",
    phone_name: "iPhone 15 Pro Max",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/apple-iphone-15-pro-max.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 17"] }, { key: "Chipset", val: ["Apple A17 Pro (3 nm)"] }, { key: "GPU", val: ["Apple GPU (6-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 8GB RAM, 512GB 8GB RAM, 1TB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["LTPO Super Retina XDR OLED, 120Hz"] }, { key: "Size", val: ["6.7 inches, 110.2 cm2 (~89.8% screen-to-body ratio)"] }, { key: "Resolution", val: ["1290 x 2796 pixels"] }] }
    ]
  },
  "apple_iphone_15_pro-12547": {
    brand: "Apple",
    phone_name: "iPhone 15 Pro",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/apple-iphone-15-pro-max.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 17"] }, { key: "Chipset", val: ["Apple A17 Pro (3 nm)"] }, { key: "GPU", val: ["Apple GPU (6-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 8GB RAM, 256GB 8GB RAM, 512GB 8GB RAM, 1TB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["LTPO Super Retina XDR OLED, 120Hz"] }, { key: "Size", val: ["6.1 inches, 91.3 cm2 (~88.2% screen-to-body ratio)"] }, { key: "Resolution", val: ["1179 x 2556 pixels"] }] }
    ]
  },
  "apple_iphone_15-12546": {
    brand: "Apple",
    phone_name: "iPhone 15",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/apple-iphone-15-pro-max.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 17"] }, { key: "Chipset", val: ["Apple A16 Bionic (4 nm)"] }, { key: "GPU", val: ["Apple GPU (5-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 256GB 6GB RAM, 512GB 6GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super Retina XDR OLED, HDR10"] }, { key: "Size", val: ["6.1 inches, 91.3 cm2 (~86.4% screen-to-body ratio)"] }, { key: "Resolution", val: ["1179 x 2556 pixels"] }] }
    ]
  },
  "apple_iphone_14_pro_max-11773": {
    brand: "Apple",
    phone_name: "iPhone 14 Pro Max",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/apple-iphone-14-pro-max.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 16"] }, { key: "Chipset", val: ["Apple A16 Bionic (4 nm)"] }, { key: "GPU", val: ["Apple GPU (5-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 256GB 6GB RAM, 512GB 6GB RAM, 1TB 6GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["LTPO Super Retina XDR OLED, 120Hz"] }, { key: "Size", val: ["6.7 inches, 110.2 cm2 (~88.3% screen-to-body ratio)"] }, { key: "Resolution", val: ["1290 x 2796 pixels"] }] }
    ]
  },
  "apple_iphone_14-11771": {
    brand: "Apple",
    phone_name: "iPhone 14",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/apple-iphone-14-pro-max.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 16"] }, { key: "Chipset", val: ["Apple A15 Bionic (5 nm)"] }, { key: "GPU", val: ["Apple GPU (5-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 256GB 6GB RAM, 512GB 6GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super Retina XDR OLED"] }, { key: "Size", val: ["6.1 inches, 90.2 cm2 (~86.0% screen-to-body ratio)"] }, { key: "Resolution", val: ["1170 x 2532 pixels"] }] }
    ]
  },
  "apple_iphone_13_pro_max-11102": {
    brand: "Apple",
    phone_name: "iPhone 13 Pro Max",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/apple-iphone-13-pro-max.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 15"] }, { key: "Chipset", val: ["Apple A15 Bionic (5 nm)"] }, { key: "GPU", val: ["Apple GPU (5-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 256GB 6GB RAM, 512GB 6GB RAM, 1TB 6GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super Retina XDR OLED, 120Hz"] }, { key: "Size", val: ["6.7 inches, 109.8 cm2 (~87.4% screen-to-body ratio)"] }, { key: "Resolution", val: ["1284 x 2778 pixels"] }] }
    ]
  },
  "apple_iphone_13-11103": {
    brand: "Apple",
    phone_name: "iPhone 13",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/apple-iphone-13-pro-max.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 15"] }, { key: "Chipset", val: ["Apple A15 Bionic (5 nm)"] }, { key: "GPU", val: ["Apple GPU (4-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 4GB RAM, 256GB 4GB RAM, 512GB 4GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super Retina XDR OLED"] }, { key: "Size", val: ["6.1 inches, 90.2 cm2 (~86.0% screen-to-body ratio)"] }, { key: "Resolution", val: ["1170 x 2532 pixels"] }] }
    ]
  },
  "apple_iphone_12_pro_max-10237": {
    brand: "Apple",
    phone_name: "iPhone 12 Pro Max",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 14.1"] }, { key: "Chipset", val: ["Apple A14 Bionic (5 nm)"] }, { key: "GPU", val: ["Apple GPU (4-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 256GB 6GB RAM, 512GB 6GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super Retina XDR OLED"] }, { key: "Size", val: ["6.7 inches, 109.8 cm2 (~87.4% screen-to-body ratio)"] }, { key: "Resolution", val: ["1284 x 2778 pixels"] }] }
    ]
  },
  "apple_iphone_12-10509": {
    brand: "Apple",
    phone_name: "iPhone 12",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 14.1"] }, { key: "Chipset", val: ["Apple A14 Bionic (5 nm)"] }, { key: "GPU", val: ["Apple GPU (4-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["64GB 4GB RAM, 128GB 4GB RAM, 256GB 4GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super Retina XDR OLED"] }, { key: "Size", val: ["6.1 inches, 90.2 cm2 (~86.0% screen-to-body ratio)"] }, { key: "Resolution", val: ["1170 x 2532 pixels"] }] }
    ]
  },
  "apple_iphone_11-9848": {
    brand: "Apple",
    phone_name: "iPhone 11",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["iOS 13"] }, { key: "Chipset", val: ["Apple A13 Bionic (7 nm+)"] }, { key: "GPU", val: ["Apple GPU (4-core graphics)"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["64GB 4GB RAM, 128GB 4GB RAM, 256GB 4GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Liquid Retina IPS LCD, 625 nits (typ)"] }, { key: "Size", val: ["6.1 inches, 90.3 cm2 (~79.0% screen-to-body ratio)"] }, { key: "Resolution", val: ["828 x 1792 pixels"] }] }
    ]
  },
  "samsung_galaxy_s24_ultra-12771": {
    brand: "Samsung",
    phone_name: "Galaxy S24 Ultra",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/samsung-galaxy-s24-ultra.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 14, One UI 6.1"] }, { key: "Chipset", val: ["Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)"] }, { key: "GPU", val: ["Adreno 750"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 12GB RAM, 512GB 12GB RAM, 1TB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Dynamic LTPO AMOLED 2X, 120Hz, HDR10+"] }, { key: "Size", val: ["6.8 inches, 113.5 cm2 (~88.5% screen-to-body ratio)"] }, { key: "Resolution", val: ["1440 x 3120 pixels"] }] }
    ]
  },
  "samsung_galaxy_s24_plus-12772": {
    brand: "Samsung",
    phone_name: "Galaxy S24+",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 14"] }, { key: "Chipset", val: ["Exynos 2400 (4 nm)"] }, { key: "GPU", val: ["Xclipse 940"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 12GB RAM, 512GB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Dynamic LTPO AMOLED 2X, 120Hz"] }, { key: "Size", val: ["6.7 inches, 110.2 cm2 (~91.6% screen-to-body ratio)"] }, { key: "Resolution", val: ["1440 x 3120 pixels"] }] }
    ]
  },
  "samsung_galaxy_s24-12773": {
    brand: "Samsung",
    phone_name: "Galaxy S24",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 14"] }, { key: "Chipset", val: ["Exynos 2400 (4 nm)"] }, { key: "GPU", val: ["Xclipse 940"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 8GB RAM, 256GB 8GB RAM, 512GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Dynamic LTPO AMOLED 2X, 120Hz"] }, { key: "Size", val: ["6.2 inches, 96.3 cm2 (~90.9% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2340 pixels"] }] }
    ]
  },
  "samsung_galaxy_s23_ultra-12024": {
    brand: "Samsung",
    phone_name: "Galaxy S23 Ultra",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, One UI 5.1"] }, { key: "Chipset", val: ["Qualcomm SM8550-AC Snapdragon 8 Gen 2 (4 nm)"] }, { key: "GPU", val: ["Adreno 740"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 8GB RAM, 256GB 12GB RAM, 512GB 12GB RAM, 1TB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Dynamic AMOLED 2X, 120Hz, HDR10+"] }, { key: "Size", val: ["6.8 inches, 114.7 cm2 (~89.9% screen-to-body ratio)"] }, { key: "Resolution", val: ["1440 x 3088 pixels"] }] }
    ]
  },
  "samsung_galaxy_s22_ultra-11251": {
    brand: "Samsung",
    phone_name: "Galaxy S22 Ultra 5G",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 12, One UI 4.1"] }, { key: "Chipset", val: ["Qualcomm SM8450 Snapdragon 8 Gen 1 (4 nm)"] }, { key: "GPU", val: ["Adreno 730"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 8GB RAM, 256GB 12GB RAM, 512GB 12GB RAM, 1TB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Dynamic AMOLED 2X, 120Hz, HDR10+"] }, { key: "Size", val: ["6.8 inches, 114.7 cm2 (~90.2% screen-to-body ratio)"] }, { key: "Resolution", val: ["1440 x 3088 pixels"] }] }
    ]
  },
  "samsung_galaxy_a55-12824": {
    brand: "Samsung",
    phone_name: "Galaxy A55 5G",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 14, One UI 6.1"] }, { key: "Chipset", val: ["Exynos 1480 (4 nm)"] }, { key: "GPU", val: ["Xclipse 530"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 8GB RAM, 256GB 8GB RAM, 256GB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super AMOLED, 120Hz, HDR10+"] }, { key: "Size", val: ["6.6 inches, 106.9 cm2 (~85.8% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2340 pixels"] }] }
    ]
  },
  "samsung_galaxy_a54-12070": {
    brand: "Samsung",
    phone_name: "Galaxy A54 5G",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, One UI 5.1"] }, { key: "Chipset", val: ["Exynos 1380 (5 nm)"] }, { key: "GPU", val: ["Mali-G68 MP5"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 128GB 8GB RAM, 256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super AMOLED, 120Hz, HDR10+"] }, { key: "Size", val: ["6.4 inches, 100.5 cm2 (~82.9% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2340 pixels"] }] }
    ]
  },
  "samsung_galaxy_a35-12825": {
    brand: "Samsung",
    phone_name: "Galaxy A35",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 14"] }, { key: "Chipset", val: ["Exynos 1380 (5 nm)"] }, { key: "GPU", val: ["Mali-G68 MP5"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 128GB 8GB RAM, 256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super AMOLED, 120Hz"] }, { key: "Size", val: ["6.6 inches, 106.9 cm2 (~84.8% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2340 pixels"] }] }
    ]
  },
  "samsung_galaxy_a34-12071": {
    brand: "Samsung",
    phone_name: "Galaxy A34",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13"] }, { key: "Chipset", val: ["Mediatek MT6877V Dimensity 1080 (6 nm)"] }, { key: "GPU", val: ["Mali-G68 MC4"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 128GB 8GB RAM, 256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["Super AMOLED, 120Hz"] }, { key: "Size", val: ["6.6 inches, 106.9 cm2 (~84.9% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2340 pixels"] }] }
    ]
  },
  "poco_x6_pro-12717": {
    brand: "Xiaomi",
    phone_name: "Poco X6 Pro",
    thumbnail: "https://fdn2.gsmarena.com/videomp4/xiaomi-poco-x6-pro.mp4",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 14, HyperOS"] }, { key: "Chipset", val: ["Mediatek Dimensity 8300 Ultra (4 nm)"] }, { key: "GPU", val: ["Mali-G615 MC6"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 8GB RAM, 256GB 12GB RAM, 512GB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["AMOLED, 120Hz, HDR10+, Dolby Vision"] }, { key: "Size", val: ["6.67 inches, 107.4 cm2 (~90.1% screen-to-body ratio)"] }, { key: "Resolution", val: ["1220 x 2712 pixels"] }] }
    ]
  },
  "poco_f5-12258": {
    brand: "Xiaomi",
    phone_name: "Poco F5",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, MIUI 14"] }, { key: "Chipset", val: ["Qualcomm SM7475-AB Snapdragon 7+ Gen 2 (4 nm)"] }, { key: "GPU", val: ["Adreno 725"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 8GB RAM, 256GB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["AMOLED, 68B colors, 120Hz, Dolby Vision"] }, { key: "Size", val: ["6.67 inches, 107.4 cm2 (~88.9% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2400 pixels"] }] }
    ]
  },
  "poco_x3_pro-10805": {
    brand: "Xiaomi",
    phone_name: "Poco X3 Pro",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 11, MIUI 12.5"] }, { key: "Chipset", val: ["Qualcomm Snapdragon 860 (7 nm)"] }, { key: "GPU", val: ["Adreno 640"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 128GB 8GB RAM, 256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["IPS LCD, 120Hz, HDR10"] }, { key: "Size", val: ["6.67 inches, 107.4 cm2 (~84.6% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2400 pixels"] }] }
    ]
  },
  "infinix_hot_30-12195": {
    brand: "Infinix",
    phone_name: "Hot 30",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, XOS 12.6"] }, { key: "Chipset", val: ["Mediatek MT6769H Helio G88 (12nm)"] }, { key: "GPU", val: ["Mali-G52 MC2"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 8GB RAM, 256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["IPS LCD, 90Hz"] }, { key: "Size", val: ["6.78 inches, 109.2 cm2 (~84.5% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2460 pixels"] }] }
    ]
  },
  "infinix_hot_40_pro-12711": {
    brand: "Infinix",
    phone_name: "Hot 40 Pro",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, XOS 13.5"] }, { key: "Chipset", val: ["Mediatek MT8781 Helio G99 (6nm)"] }, { key: "GPU", val: ["Mali-G57 MC2"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["IPS LCD, 120Hz"] }, { key: "Size", val: ["6.78 inches, 109.2 cm2 (~84.5% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2460 pixels"] }] }
    ]
  },
  "xiaomi_redmi_note_13_pro-12581": {
    brand: "Xiaomi",
    phone_name: "Redmi Note 13 Pro",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, MIUI 14"] }, { key: "Chipset", val: ["Qualcomm SM7435-AB Snapdragon 7s Gen 2 (4 nm)"] }, { key: "GPU", val: ["Adreno 710"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 8GB RAM, 512GB 12GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["AMOLED, 68B colors, 120Hz, Dolby Vision"] }, { key: "Size", val: ["6.67 inches, 107.4 cm2 (~89.7% screen-to-body ratio)"] }, { key: "Resolution", val: ["1220 x 2712 pixels"] }] }
    ]
  },
  "xiaomi_redmi_note_13-12484": {
    brand: "Xiaomi",
    phone_name: "Redmi Note 13",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, MIUI 14"] }, { key: "Chipset", val: ["Mediatek Dimensity 6080 (6 nm)"] }, { key: "GPU", val: ["Mali-G57 MC2"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 6GB RAM, 256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["AMOLED, 120Hz"] }, { key: "Size", val: ["6.67 inches, 107.4 cm2 (~88.9% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2400 pixels"] }] }
    ]
  },
  "xiaomi_redmi_note_12-12063": {
    brand: "Xiaomi",
    phone_name: "Redmi Note 12",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 12, MIUI 14"] }, { key: "Chipset", val: ["Qualcomm SM4375 Snapdragon 4 Gen 1 (6 nm)"] }, { key: "GPU", val: ["Adreno 619"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 4GB RAM, 128GB 6GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["AMOLED, 120Hz, 1200 nits (peak)"] }, { key: "Size", val: ["6.67 inches, 107.4 cm2 (~85.0% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2400 pixels"] }] }
    ]
  },
  "tecno_pova_5_pro-12497": {
    brand: "Tecno",
    phone_name: "Pova 5 Pro",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13, HIOS 13"] }, { key: "Chipset", val: ["Mediatek Dimensity 6080 (6 nm)"] }, { key: "GPU", val: ["Mali-G57 MC2"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["128GB 8GB RAM, 256GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["IPS LCD, 120Hz"] }, { key: "Size", val: ["6.78 inches, 109.2 cm2 (~84.7% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2460 pixels"] }] }
    ]
  },
  "oneplus_12-12725": {
    brand: "OnePlus",
    phone_name: "12",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 14"] }, { key: "Chipset", val: ["Qualcomm SM8650-AB Snapdragon 8 Gen 3 (4 nm)"] }, { key: "GPU", val: ["Adreno 750"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["256GB 12GB RAM, 512GB 16GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["LTPO AMOLED, 1B colors, 120Hz"] }, { key: "Size", val: ["6.82 inches, 113.0 cm2 (~90.8% screen-to-body ratio)"] }, { key: "Resolution", val: ["1440 x 3168 pixels"] }] }
    ]
  },
  "realme_c55-12159": {
    brand: "Realme",
    phone_name: "C55",
    thumbnail: "",
    specifications: [
      { title: "Platform", specs: [{ key: "OS", val: ["Android 13"] }, { key: "Chipset", val: ["Mediatek Helio G88 (12nm)"] }, { key: "GPU", val: ["Mali-G52 MC2"] }] },
      { title: "Memory", specs: [{ key: "Internal", val: ["64GB 4GB RAM, 128GB 6GB RAM, 128GB 8GB RAM"] }] },
      { title: "Display", specs: [{ key: "Type", val: ["IPS LCD, 90Hz"] }, { key: "Size", val: ["6.72 inches, 109.0 cm2 (~85.9% screen-to-body ratio)"] }, { key: "Resolution", val: ["1080 x 2400 pixels"] }] }
    ]
  }
};

/**
 * Helper to autocorrect common brand and keyword typos for Free Fire devices.
 * Helps users find their devices quickly even if they misspell the brand.
 */
function correctTypo(query: string): string {
  const q = query.toLowerCase().trim();
  if (!q) return '';

  const corrections: Record<string, string> = {
    "opo": "oppo",
    "opp": "oppo",
    "vvo": "vivo",
    "viv": "vivo",
    "samung": "samsung",
    "samsng": "samsung",
    "ralme": "realme",
    "relme": "realme",
    "infinx": "infinix",
    "infnix": "infinix",
    "teco": "tecno",
    "tcno": "tecno",
    "iphne": "iphone",
    "ipone": "iphone",
    "noting": "nothing",
    "onepl": "oneplus",
    "oneplu": "oneplus",
    "huwei": "huawei",
    "huaw": "huawei",
    "motrola": "motorola",
    "nok": "nokia",
    "xiao": "xiaomi",
    "xiomi": "xiaomi",
    "redm": "redmi",
    "poc": "poco",
    "gogle": "google",
    "pxel": "pixel",
    "iqo": "iqoo",
    "blak shark": "black shark",
    "rog": "rog phone"
  };

  const words = q.split(/\s+/);
  const correctedWords = words.map(word => {
    if (corrections[word]) {
      return corrections[word];
    }
    // Also check prefix matches for typo tolerance
    for (const [key, val] of Object.entries(corrections)) {
      if (word.length >= 3 && key.startsWith(word) && val !== "pixel") {
        return val;
      }
    }
    return word;
  });

  return correctedWords.join(" ");
}

/**
 * Sorts and ranks search results to prioritize exact matches, brand-starts-with,
 * model-contains, and model numbers for a Google-Search-like feel.
 */
function rankSearchResults(
  results: Array<{ brand: string; phone_name: string; slug: string; image: string }>,
  query: string
): Array<{ brand: string; phone_name: string; slug: string; image: string }> {
  const q = query.toLowerCase().trim();
  if (!q) return results;

  return [...results].sort((a, b) => {
    const nameA = a.phone_name.toLowerCase();
    const nameB = b.phone_name.toLowerCase();
    const brandA = a.brand.toLowerCase();
    const brandB = b.brand.toLowerCase();

    // 1. Exact match gets highest priority
    if (nameA === q) return -1;
    if (nameB === q) return 1;

    // 2. Starts with query
    if (nameA.startsWith(q) && !nameB.startsWith(q)) return -1;
    if (nameB.startsWith(q) && !nameA.startsWith(q)) return 1;

    // 3. Brand starts with query
    if (brandA.startsWith(q) && !brandB.startsWith(q)) return -1;
    if (brandB.startsWith(q) && !brandA.startsWith(q)) return 1;

    // 4. Contains query
    const aContains = nameA.includes(q);
    const bContains = nameB.includes(q);
    if (aContains && !bContains) return -1;
    if (bContains && !aContains) return 1;

    return 0;
  });
}

/**
 * Searches the phone specification API for a phone model.
 * Supports partial search, brand + model search, model numbers, and typo tolerance.
 * 
 * @param query The search query entered by the user
 * @returns Promise resolving to an array of phone results (brand, name, slug, image)
 */
export async function searchDevice(query: string): Promise<Array<{ brand: string; phone_name: string; slug: string; image: string }>> {
  const rawQuery = query.trim();
  if (!rawQuery) return [];

  // 1. Generate typo-corrected query
  const correctedQuery = correctTypo(rawQuery);
  const finalQuery = correctedQuery || rawQuery;
  const encodedQuery = encodeURIComponent(finalQuery);
  const queryLower = finalQuery.toLowerCase();

  let apiResults: Array<{ brand: string; phone_name: string; slug: string; image: string }> = [];

  // Try phone-specs-api.vercel.app as the primary endpoint
  try {
    const url = `https://phone-specs-api.vercel.app/search?query=${encodedQuery}`;
    const res = await fetch(url);
    if (res.ok) {
      const json = await res.json();
      if (json.status && json.data && Array.isArray(json.data.phones)) {
        apiResults = json.data.phones;
      }
    }
  } catch (error) {
    console.warn('Error in searchDevice primary API, trying backup:', error);
  }

  // Backup API try if primary returned empty or failed
  if (apiResults.length === 0) {
    try {
      const backupUrl = `https://api-mobilespecs.azharimm.dev/search?query=${encodedQuery}`;
      const resBackup = await fetch(backupUrl);
      if (resBackup.ok) {
        const jsonBackup = await resBackup.json();
        if (jsonBackup.status && jsonBackup.data && Array.isArray(jsonBackup.data.phones)) {
          apiResults = jsonBackup.data.phones;
        }
      }
    } catch (backupError) {
      console.warn('Error in searchDevice backup API:', backupError);
    }
  }

  // High-fidelity fallback to curated offline specs database of real devices ONLY if both APIs failed
  if (apiResults.length === 0) {
    console.log('Using robust offline database fallback for search query:', finalQuery);
    apiResults = Object.keys(OFFLINE_SPEC_DATABASE).map(slug => {
      const info = OFFLINE_SPEC_DATABASE[slug];
      return {
        brand: info.brand,
        phone_name: info.phone_name,
        slug: slug,
        image: info.thumbnail
      };
    }).filter(phone => {
      const fullName = `${phone.brand} ${phone.phone_name}`.toLowerCase();
      const queryWords = queryLower.split(/\s+/);
      return queryWords.every(word => fullName.includes(word));
    });
  }

  // Return ranked results to match Google Search elegance
  return rankSearchResults(apiResults, finalQuery);
}

/**
 * Helper to find specific specifications in the nested categories array returned by the API
 */
function findSpecValue(categories: any[], categoryTitle: string, specKey: string): string | null {
  if (!Array.isArray(categories)) return null;
  
  const category = categories.find(
    (cat) => cat && typeof cat.title === 'string' && cat.title.toLowerCase() === categoryTitle.toLowerCase()
  );
  if (!category || !Array.isArray(category.specs)) return null;
  
  const spec = category.specs.find(
    (s: any) => s && typeof s.key === 'string' && s.key.toLowerCase() === specKey.toLowerCase()
  );
  if (!spec || !Array.isArray(spec.val) || spec.val.length === 0) return null;
  
  return spec.val[0];
}

/**
 * Clean helper to parse RAM from the Internal memory specification
 * Returns "Not Available" if not present, and never guesses
 */
function parseRAM(internalSpec: string | null): string {
  if (!internalSpec) return 'Not Available';
  
  // Extract RAM from strings like "128GB 6GB RAM, 256GB 8GB RAM" or "64GB 4GB RAM" or "6GB RAM"
  // Look for patterns like "6GB RAM" or "8 GB RAM"
  const ramMatch = internalSpec.match(/(\d+)\s*GB\s*RAM/i) || internalSpec.match(/(\d+)\s*GB/i);
  if (ramMatch) {
    return `${ramMatch[1]} GB`;
  }
  return internalSpec.trim();
}

/**
 * Clean helper to parse Screen Size from the Size specification
 */
function parseScreenSize(sizeSpec: string | null): string {
  if (!sizeSpec) return 'Not Available';
  // Extracts "6.6 inches" from "6.6 inches, 104.9 cm2 (~84.1% screen-to-body ratio)"
  const match = sizeSpec.match(/(\d+\.?\d*)\s*inches/i);
  return match ? `${match[1]} inches` : sizeSpec.trim();
}

/**
 * Clean helper to parse Screen Refresh Rate from Display specifications (Type or Size)
 * GSM Arena Display specification Type often includes: "Super AMOLED, 120Hz, HDR10+"
 */
function parseRefreshRate(typeSpec: string | null, sizeSpec: string | null): string {
  const fullText = `${typeSpec || ''} ${sizeSpec || ''}`.toLowerCase();
  const hzMatch = fullText.match(/(\d+)\s*hz/);
  return hzMatch ? `${hzMatch[1]} Hz` : 'Not Available';
}

/**
 * Clean helper to parse OS Version (Android vs iOS) from the Platform OS specification
 */
function parseOS(osSpec: string | null): string {
  if (!osSpec) return 'Not Available';
  const match = osSpec.match(/(Android\s*\d+)/i) || osSpec.match(/(iOS\s*\d+)/i);
  return match ? match[1] : osSpec.trim();
}

/**
 * Fetches real specifications of a phone using its slug.
 * If the external API is down or blocked, this will query our curated, 100% authentic
 * offline specifications database.
 * 
 * @param phoneSlug The phone's unique slug identifier
 * @returns Promise resolving to RealDeviceSpecs or throws DeviceNotFoundError
 */
export async function fetchDeviceSpecifications(phoneSlug: string): Promise<RealDeviceSpecs> {
  const primaryUrl = `https://phone-specs-api.vercel.app/${phoneSlug}`;
  let data: any = null;
  
  try {
    const res = await fetch(primaryUrl);
    if (res.ok) {
      const json = await res.json();
      if (json.status && json.data) {
        data = json.data;
      }
    }
  } catch (err) {
    console.warn('Error fetching specs from primary API, trying backup:', err);
  }
  
  // Try backup if primary failed or returned nothing
  if (!data) {
    try {
      const backupUrl = `https://api-mobilespecs.azharimm.dev/${phoneSlug}`;
      const resBackup = await fetch(backupUrl);
      if (resBackup.ok) {
        const jsonBackup = await resBackup.json();
        if (jsonBackup.status && jsonBackup.data) {
          data = jsonBackup.data;
        }
      }
    } catch (backupErr) {
      console.warn('Error fetching specs from backup API:', backupErr);
    }
  }

  // High-fidelity fallback to curated offline specs database of real devices
  if (!data && OFFLINE_SPEC_DATABASE[phoneSlug]) {
    console.log('Using offline specs database for device slug:', phoneSlug);
    data = OFFLINE_SPEC_DATABASE[phoneSlug];
  }
  
  if (!data || !Array.isArray(data.specifications)) {
    throw new DeviceNotFoundError('Device specifications could not be retrieved from the API or local database.');
  }
  
  const specs = data.specifications;
  
  // Extract all the required fields from the API specifications
  const rawRam = findSpecValue(specs, 'Memory', 'Internal');
  const rawProcessor = findSpecValue(specs, 'Platform', 'Chipset');
  const rawGpu = findSpecValue(specs, 'Platform', 'GPU');
  const rawDisplayType = findSpecValue(specs, 'Display', 'Type');
  const rawDisplaySize = findSpecValue(specs, 'Display', 'Size');
  const rawResolution = findSpecValue(specs, 'Display', 'Resolution');
  const rawOs = findSpecValue(specs, 'Platform', 'OS');
  
  // Format precisely. If unavailable, return "Not Available" as mandated.
  const parsedSpecs: RealDeviceSpecs = {
    brand: data.brand || 'Not Available',
    model: data.phone_name || 'Not Available',
    ram: parseRAM(rawRam),
    processor: rawProcessor ? rawProcessor.trim() : 'Not Available',
    gpu: rawGpu ? rawGpu.trim() : 'Not Available',
    refreshRate: parseRefreshRate(rawDisplayType, rawDisplaySize),
    resolution: rawResolution ? rawResolution.trim() : 'Not Available',
    screenSize: parseScreenSize(rawDisplaySize),
    osVersion: parseOS(rawOs),
    thumbnail: data.thumbnail || ''
  };
  
  return parsedSpecs;
}

/**
 * Dynamic calculation of gaming capability score based strictly on real device hardware specifications.
 */
export function calculateGamingScore(specs: RealDeviceSpecs): number {
  let score = 55; // Base budget score
  
  // 1. RAM Score Component (up to +15)
  const ramMatch = specs.ram.match(/(\d+)/);
  if (ramMatch) {
    const ramGb = parseInt(ramMatch[1], 10);
    if (ramGb >= 16) score += 15;
    else if (ramGb >= 12) score += 13;
    else if (ramGb >= 8) score += 10;
    else if (ramGb >= 6) score += 7;
    else if (ramGb >= 4) score += 4;
  }
  
  // 2. Refresh Rate Component (up to +15)
  const hzMatch = specs.refreshRate.match(/(\d+)/);
  if (hzMatch) {
    const hz = parseInt(hzMatch[1], 10);
    if (hz >= 144) score += 15;
    else if (hz >= 120) score += 12;
    else if (hz >= 90) score += 8;
  }
  
  // 3. Processor / GPU Component (up to +15)
  const proc = specs.processor.toLowerCase();
  const gpu = specs.gpu.toLowerCase();
  const isFlagship = 
    proc.includes('snapdragon 8') || 
    proc.includes('bionic') || 
    proc.includes('dimensity 9') || 
    proc.includes('tensor g4') || 
    gpu.includes('adreno 7') || 
    gpu.includes('apple gpu');
    
  const isMidrange = 
    proc.includes('snapdragon 7') || 
    proc.includes('dimensity 7') || 
    proc.includes('dimensity 8') || 
    proc.includes('exynos 13') || 
    proc.includes('exynos 14') || 
    gpu.includes('adreno 6');
    
  if (isFlagship) {
    score += 15;
  } else if (isMidrange) {
    score += 8;
  }
  
  return Math.min(99, Math.max(50, score));
}

/**
 * Calculates sensitivity settings based ONLY on the real specifications returned by the API.
 * Inputs: RAM, Processor, Refresh Rate, GPU, Screen Resolution.
 */
export function generateSensitivity(specs: RealDeviceSpecs): SensitivitySettings {
  // Base general sensitivity is around 94
  let general = 94;

  // 1. Refresh Rate adjustment
  const hzMatch = specs.refreshRate.match(/(\d+)/);
  const hz = hzMatch ? parseInt(hzMatch[1], 10) : 60;
  if (hz >= 120) {
    // High refresh screens need lower sensitivity to avoid overflicking because touch response is extremely high
    general = 88;
  } else if (hz >= 90) {
    general = 92;
  } else {
    // 60Hz and lower screens have higher friction/less response. Higher sensitivity helps pull drag headshots.
    general = 97;
  }

  // 2. RAM adjustment
  const ramMatch = specs.ram.match(/(\d+)/);
  if (ramMatch) {
    const ramGb = parseInt(ramMatch[1], 10);
    if (ramGb >= 12) {
      general -= 2; // Extra smooth frames, reduce sensitivity for pixel lock
    } else if (ramGb >= 8) {
      general -= 1;
    } else if (ramGb <= 4) {
      general += 2; // Micro stutters need slightly wider swipe scaling
    }
  }

  // 3. Processor / GPU adjustment
  const proc = specs.processor.toLowerCase();
  const gpu = specs.gpu.toLowerCase();
  const isHighEnd = 
    proc.includes('snapdragon 8') || 
    proc.includes('bionic') || 
    proc.includes('dimensity 9') || 
    gpu.includes('adreno 7') || 
    gpu.includes('apple gpu');
    
  if (isHighEnd) {
    general -= 1; // High precise polling, reduce by 1
  } else if (proc.includes('helio') || proc.includes('unisoc') || proc.includes('snapdragon 4')) {
    general += 2; // Lower end budget processors need higher drag scaling
  }

  // 4. Resolution adjustment
  const res = specs.resolution.toLowerCase();
  if (res.includes('1440') || res.includes('qhd') || res.includes('wqhd') || res.includes('2k') || res.includes('2160') || res.includes('2840')) {
    general += 2; // Higher density displays require more physical swipe distance to cross the screen
  } else if (res.includes('720') || res.includes('hd')) {
    general -= 1;
  }

  // Ensure general sensitivity is within a tournament-safe range of [80, 100]
  general = Math.min(100, Math.max(80, general));

  return {
    general: general,
    redDot: Math.min(100, Math.max(80, general - 4)),
    scope2x: Math.min(100, Math.max(75, general - 8)),
    scope4x: Math.min(100, Math.max(70, general - 12)),
    sniperScope: hz >= 120 ? 40 : hz >= 90 ? 46 : 52,
    freeLook: Math.min(100, Math.max(50, general - 25))
  };
}

/**
 * Calculates fire button size and details from real device specifications.
 * Screen size and refresh rate determine the size.
 */
export function generateFireButtonRecommendation(specs: RealDeviceSpecs): {
  size: number;
  position: string;
  reason: string;
} {
  const sizeMatch = specs.screenSize.match(/(\d+\.?\d*)/);
  const size = sizeMatch ? parseFloat(sizeMatch[1]) : 6.5;

  let buttonSize = 44; // Default balanced size

  if (size < 6.2) {
    // Smaller screen -> larger button to make sure it's hit reliably
    buttonSize = 48;
  } else if (size > 6.6) {
    // Larger screen -> smaller button for more drag space and clean view
    buttonSize = 40;
  } else {
    buttonSize = 44;
  }

  // Touch sensitivity tweak from refresh rate
  const hzMatch = specs.refreshRate.match(/(\d+)/);
  const hz = hzMatch ? parseInt(hzMatch[1], 10) : 60;
  if (hz >= 120) {
    buttonSize -= 2;
  } else if (hz >= 90) {
    buttonSize -= 1;
  }

  let position = 'Bottom Right (Standard position)';
  let reason = '';

  if (size < 6.2) {
    position = 'Lower Right Side (Elevated 20px)';
    reason = `With a smaller screen size of ${specs.screenSize}, button size of ${buttonSize}% ensures high touch accuracy without missing the button under rapid dragging. Raising it slightly gives your thumb more drag-down space for recoil compensation.`;
  } else if (size > 6.6) {
    position = 'Bottom Right Lower Edge';
    reason = `On this expansive ${specs.screenSize} display, a compact ${buttonSize}% button frees up screen visibility and increases your vertical dragging canvas by 25%. This prevents overshooting when using dynamic drag speeds.`;
  } else {
    position = 'Bottom Right Center (Offset 15px from edge)';
    reason = `Perfectly optimized for your ${specs.screenSize} screen. This ${buttonSize}% button diameter sits comfortably within standard thumb sweep range. Ideal for both one-tap shotgun clips and persistent rifle headshots.`;
  }

  return {
    size: buttonSize,
    position,
    reason
  };
}

/**
 * Maps parsed specifications to the final unified Device interface.
 */
export function mapToDevice(specs: RealDeviceSpecs): Device {
  const gamingScore = calculateGamingScore(specs);
  const sensitivity = generateSensitivity(specs);
  const fireButton = generateFireButtonRecommendation(specs);
  
  // Deduce Playstyle from specifications
  const hzMatch = specs.refreshRate.match(/(\d+)/);
  const hz = hzMatch ? parseInt(hzMatch[1], 10) : 60;
  
  const ramMatch = specs.ram.match(/(\d+)/);
  const ramGb = ramMatch ? parseInt(ramMatch[1], 10) : 4;
  
  let playstyle: 'Aggressive Rusher' | 'Rifler' | 'Sniper' | 'Balanced' = 'Balanced';
  let fightingRange = 'Medium Range';
  let difficulty: 'Easy' | 'Medium' | 'Hard' = 'Easy';
  
  if (hz >= 120 && ramGb >= 8) {
    playstyle = 'Aggressive Rusher';
    fightingRange = 'Close to Medium Range';
    difficulty = 'Hard';
  } else if (specs.screenSize !== 'Not Available' && parseFloat(specs.screenSize) >= 6.7) {
    playstyle = 'Sniper';
    fightingRange = 'Long Range / Precision';
    difficulty = 'Hard';
  } else if (ramGb >= 6) {
    playstyle = 'Rifler';
    fightingRange = 'Medium Range';
    difficulty = 'Easy';
  } else {
    playstyle = 'Balanced';
    fightingRange = 'Medium to Long Range';
    difficulty = 'Easy';
  }
  
  let playstyleReason = `The ${specs.model} features a ${specs.refreshRate} display and ${specs.processor} processor. `;
  if (playstyle === 'Aggressive Rusher') {
    playstyleReason += `With hyper-fast ${specs.refreshRate} and stable ${specs.ram} RAM, your handset is perfectly calibrated for rapid 360-degree close-combat rushing and sub-millisecond drag resets.`;
  } else if (playstyle === 'Sniper') {
    playstyleReason += `The large ${specs.screenSize} display delivers pixel-perfect long-range precision. Lower sniper sensitivity provides drift-free scoping to land instant marksman headshots.`;
  } else if (playstyle === 'Rifler') {
    playstyleReason += `With highly reliable midrange specs, this layout stabilizes vertical recoil during mid-distance spray-downs, helping bullets lock cleanly onto head-level.`;
  } else {
    playstyleReason += `Balanced configuration provides a stable baseline to handle both close-range rushes and medium-range tap shots without display latency or sudden tearing.`;
  }

  return {
    id: `real-${specs.brand.toLowerCase()}-${specs.model.toLowerCase()}`.replace(/[^a-z0-9]/g, '-'),
    brand: specs.brand,
    model: specs.model,
    ram: specs.ram,
    processor: specs.processor,
    gpu: specs.gpu,
    resolution: specs.resolution,
    refreshRate: specs.refreshRate,
    screenSize: specs.screenSize,
    osVersion: specs.osVersion,
    gamingScore,
    sensitivity,
    fireButtonSize: fireButton.size,
    fireButtonPosition: fireButton.position,
    playstyle,
    fightingRange,
    difficulty,
    playstyleReason
  };
}
