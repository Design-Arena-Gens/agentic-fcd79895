export const metadata = {
  title: 'Farm Friends Sing-Along',
  description: 'Adorable cartoon animals singing nursery rhymes on a sunny farm',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
