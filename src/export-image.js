export async function exportElementToPng(element, filename = 'chart-7stars.png') {
  if (!window.html2canvas) throw new Error('html2canvas ยังไม่พร้อมใช้งาน');
  const canvas = await window.html2canvas(element, {
    backgroundColor: '#ffffff',
    scale: 2,
    useCORS: true
  });
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
