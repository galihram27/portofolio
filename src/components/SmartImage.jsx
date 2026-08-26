import { useState } from 'react'

/**
 * Gambar dengan placeholder otomatis.
 *
 * Selama `src` masih kosong ATAU file-nya belum ada di folder /public,
 * komponen ini menampilkan kotak placeholder berisi petunjuk path, jadi
 * halaman tidak pernah menampilkan ikon "gambar rusak".
 * Begitu file yang benar diunggah, gambar langsung tampil tanpa ubah kode.
 *
 * @param {string}  src         path gambar, mis. '/profile.jpg'
 * @param {string}  alt         teks alternatif (aksesibilitas)
 * @param {node}    icon        ikon yang tampil di placeholder
 * @param {string}  hint        teks petunjuk di placeholder
 * @param {string}  className   kelas untuk elemen <img>
 * @param {string}  wrapperClassName kelas untuk pembungkus (ukuran & radius)
 */
export default function SmartImage({
  src,
  alt,
  icon,
  hint,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  objectPosition,
}) {
  const [failed, setFailed] = useState(false)
  const showPlaceholder = !src || failed

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {showPlaceholder ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-ink-300 bg-ink-100/60 p-4 text-center dark:border-white/10 dark:bg-white/[0.02]">
          {icon && <span className="text-ink-400 dark:text-ink-600">{icon}</span>}
          {hint && (
            <span className="font-mono text-[10px] leading-relaxed break-all text-ink-500">
              {hint}
            </span>
          )}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          style={objectPosition ? { objectPosition } : undefined}
          className={`h-full w-full object-cover ${className}`}
        />
      )}
    </div>
  )
}
