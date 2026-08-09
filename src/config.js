export const APP_CONFIG = {
  appName: 'ระบบเลข 7 ตัว 4 ฐาน',
  version: 'structured-v1.0',
  showRowLabels: true,
  remoteDatabase: {
    enabled: true,
    url: 'https://script.google.com/macros/s/AKfycbzS9qInKDgePHtgrHMjuAVkkcjeiCL9GWLH_82Ufu00suIVBiojuAC-gh2juDt9QzM/exec',
    // ปัจจุบัน WebApp ใช้ JSON ใน /data เป็น Source of Truth
    // เปิดใช้ remote data แทน local ได้ภายหลังเมื่อกำหนด schema ตรงกันแล้ว
    useAsSourceOfTruth: false
  }
};
