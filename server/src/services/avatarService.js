import { badRequest } from '../utils/httpError.js';

// Validate container signatures and dimensions before accepting inert raster data.
// SVG and HTML are never accepted or served. Avatar responses are private and nosniff.
export function validateAvatar(bytes, mime) {
  const fail = () => { throw badRequest('INVALID_AVATAR', 'Choose a valid PNG, JPEG or WebP image, no larger than 2 MB and 4096 × 4096 pixels.'); };
  if (!Buffer.isBuffer(bytes) || bytes.length < 24 || bytes.length > 2 * 1024 * 1024) return fail();
  let width = 0;
  let height = 0;
  if (mime === 'image/png') {
    if (!bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return fail();
    if (bytes.toString('ascii', 12, 16) !== 'IHDR' || bytes.readUInt32BE(8) !== 13) return fail();
    width = bytes.readUInt32BE(16); height = bytes.readUInt32BE(20);
    let offset = 8;
    let data = false;
    let end = false;
    while (offset + 12 <= bytes.length) {
      const size = bytes.readUInt32BE(offset);
      const type = bytes.toString('ascii', offset + 4, offset + 8);
      if (offset + size + 12 > bytes.length) return fail();
      if (type === 'IDAT') data = true;
      offset += size + 12;
      if (type === 'IEND') { end = size === 0 && offset === bytes.length; break; }
    }
    if (!data || !end) return fail();
  } else if (mime === 'image/jpeg') {
    if (bytes[0] !== 255 || bytes[1] !== 216 || bytes.at(-2) !== 255 || bytes.at(-1) !== 217) return fail();
    let offset = 2;
    while (offset + 4 < bytes.length) {
      if (bytes[offset++] !== 255) return fail();
      while (bytes[offset] === 255) offset += 1;
      const marker = bytes[offset++];
      if (marker === 218) break;
      const size = bytes.readUInt16BE(offset);
      if (size < 2 || offset + size > bytes.length) return fail();
      if ([192, 193, 194].includes(marker) && size >= 8) {
        height = bytes.readUInt16BE(offset + 3); width = bytes.readUInt16BE(offset + 5);
      }
      offset += size;
    }
  } else if (mime === 'image/webp') {
    if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP' || bytes.readUInt32LE(4) + 8 !== bytes.length) return fail();
    const type = bytes.toString('ascii', 12, 16);
    if (type === 'VP8X' && bytes.length >= 30) {
      // Animated avatars are intentionally rejected.
      if (bytes[20] & 2) return fail();
      width = 1 + bytes.readUIntLE(24, 3); height = 1 + bytes.readUIntLE(27, 3);
    } else if (type === 'VP8 ' && bytes.length >= 30 && bytes.subarray(23, 26).equals(Buffer.from([157, 1, 42]))) {
      width = bytes.readUInt16LE(26) & 16383; height = bytes.readUInt16LE(28) & 16383;
    } else if (type === 'VP8L' && bytes.length >= 25 && bytes[20] === 47) {
      const bits = bytes.readUInt32LE(21); width = (bits & 16383) + 1; height = ((bits >>> 14) & 16383) + 1;
    } else return fail();
  } else return fail();
  if (!width || !height || width > 4096 || height > 4096) return fail();
  return { width, height };
}
