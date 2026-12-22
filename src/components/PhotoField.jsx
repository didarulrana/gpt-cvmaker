import { useState } from 'react';
import { t } from '../core/i18n.js';

const MAX_EDGE = 420;
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_PIXELS = 40_000_000;

export default function PhotoField({ value, onChange, language = 'en' }) {
  const [error, setError] = useState('');

  async function pick(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    setError('');
    try {
      if (!file.type.startsWith('image/')) {
        throw new Error('Choose an image file.');
      }
      if (file.size > MAX_FILE_SIZE) {
        throw new Error('Image must be 10 MB or smaller.');
      }
      if (typeof createImageBitmap !== 'function') {
        throw new Error('Image processing is not supported in this browser.');
      }

      const image = await createImageBitmap(file);
      try {
        if (image.width * image.height > MAX_PIXELS) {
          throw new Error('This image is too large to process. Choose a smaller image.');
        }
        const scale = Math.min(1, MAX_EDGE / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Could not process this image.');

        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const result = canvas.toDataURL('image/jpeg', 0.84);
        if (!result || result === 'data:,') throw new Error('Could not process this image.');
        onChange(result);
      } finally {
        image.close?.();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not read this image.');
    } finally {
      input.value = '';
    }
  }

  return (
    <div className="field photo-field">
      <span>{t('Photo (optional)', language)}</span>
      <input type="file" accept="image/*" onChange={pick} aria-describedby="photo-help photo-error" />
      <small id="photo-help">JPG, PNG or other image formats · up to 10 MB. Your photo is resized before saving.</small>
      {error && <small id="photo-error" className="photo-error" role="alert">{error}</small>}
      {value && (
        <div className="actions photo-preview">
          <img src={value} alt="CV profile preview" width="64" height="64" />
          <button type="button" onClick={() => { onChange(''); setError(''); }}>{t('Remove', language)}</button>
        </div>
      )}
    </div>
  );
}
