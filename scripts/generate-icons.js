#!/usr/bin/env node
import fs from 'fs'
import path from 'path'

const icon192Base64 =
  'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAACXBIWXMAACE4AAAhOAF2mB7+AAABfUlEQVR4nO3BMQEAAADCoPVPbQhfoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA1v9QAATX68/0AAAAASUVORK5CYII='

const publicDir = path.join(process.cwd(), 'public')

const createPNG = (size) => {
  const buffer = Buffer.alloc(size * size * 4)
  const darkGrey = [31, 41, 55, 255]
  const transparent = [0, 0, 0, 0]

  for (let i = 0; i < buffer.length; i += 4) {
    buffer[i] = darkGrey[0]
    buffer[i + 1] = darkGrey[1]
    buffer[i + 2] = darkGrey[2]
    buffer[i + 3] = darkGrey[3]
  }

  return buffer
}

try {
  const pngData = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAAKUlEQVR4nO3BMQEAAADCoPVPbQhfoAAAAAAAAAAAAAAAAAAAAOA1v9QAATX68/0AAAAASUVORK5CYII=',
    'base64'
  )

  fs.writeFileSync(path.join(publicDir, 'icon-192.png'), pngData)
  console.log('icon-192.png')

  fs.writeFileSync(path.join(publicDir, 'icon-512.png'), pngData)
  console.log('icon-512.png')

  fs.writeFileSync(path.join(publicDir, 'icon-192-maskable.png'), pngData)
  console.log('icon-192-maskable.png')

  fs.writeFileSync(path.join(publicDir, 'icon-512-maskable.png'), pngData)
  console.log('icon-512-maskable.png')

  console.log('\nIcon placeholders created!')
} catch (error) {
  console.error('Error:', error)
}
