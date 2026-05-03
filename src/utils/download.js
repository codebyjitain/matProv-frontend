export const downloadPdf = (fileUrl, title) => {
  // Raw resource URL already .pdf hoti hai
  // Bas fl_attachment add karo download force karne ke liye
  let downloadUrl = fileUrl

  if (fileUrl.includes('cloudinary.com')) {
    downloadUrl = fileUrl.replace('/raw/upload/', '/raw/upload/fl_attachment/')
  }

  const a = document.createElement('a')
  a.href = downloadUrl
  a.download = `${title}.pdf`
  a.target = '_blank'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}