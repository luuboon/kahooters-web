 
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const publicDir = path.join(process.cwd(), 'public')

const iconSvg = (size: number) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#1F2937"/>
  <text x="50%" y="50%" text-anchor="middle" dy="0.3em" font-size="${Math.floor(size * 0.4)}" font-weight="bold" fill="#FCD34D" font-family="system-ui">
    K
  </text>
</svg>
`

const maskableSvg = (size: number) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#1F2937"/>
  <text x="50%" y="50%" text-anchor="middle" dy="0.3em" font-size="${Math.floor(size * 0.4)}" font-weight="bold" fill="#FCD34D" font-family="system-ui">
    K
  </text>
</svg>
`

async function generateIcons() {
  try {
    await sharp(Buffer.from(iconSvg(192)))
      .png()
      .toFile(path.join(publicDir, 'icon-192.png'))
    console.log('icon-192.png')

    await sharp(Buffer.from(iconSvg(512)))
      .png()
      .toFile(path.join(publicDir, 'icon-512.png'))
    console.log('icon-512.png')

    await sharp(Buffer.from(maskableSvg(192)))
      .png()
      .toFile(path.join(publicDir, 'icon-192-maskable.png'))
    console.log('icon-192-maskable.png')

    await sharp(Buffer.from(maskableSvg(512)))
      .png()
      .toFile(path.join(publicDir, 'icon-512-maskable.png'))
    console.log('icon-512-maskable.png')

    const screenshotNarrow = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 720">
      <rect width="540" height="720" fill="#F3F4F6"/>
      <rect width="540" height="100" fill="#1F2937"/>
      <text x="270" y="50" text-anchor="middle" dy="0.3em" font-size="32" font-weight="bold" fill="#FCD34D" font-family="system-ui">
        Kahooters
      </text>
      <text x="270" y="350" text-anchor="middle" font-size="24" fill="#1F2937" font-family="system-ui">
        Real-time Quiz Game
      </text>
    </svg>
    `

    await sharp(Buffer.from(screenshotNarrow))
      .png()
      .toFile(path.join(publicDir, 'screenshot-540.png'))
    console.log('screenshot-540.png')

    const screenshotWide = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
      <rect width="1280" height="720" fill="#F3F4F6"/>
      <rect width="1280" height="100" fill="#1F2937"/>
      <text x="640" y="50" text-anchor="middle" dy="0.3em" font-size="48" font-weight="bold" fill="#FCD34D" font-family="system-ui">
        Kahooters
      </text>
      <text x="640" y="400" text-anchor="middle" font-size="32" fill="#1F2937" font-family="system-ui">
        Real-time Quiz Game
      </text>
    </svg>
    `

    await sharp(Buffer.from(screenshotWide))
      .png()
      .toFile(path.join(publicDir, 'screenshot-1280.png'))
    console.log('screenshot-1280.png')

    console.log('\nIcons generated successfully!')
  } catch (error) {
    console.error('Error generating icons:', error)
    process.exit(1)
  }
}

generateIcons()
