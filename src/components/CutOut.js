import Image from 'next/image'

// A cut-out person standing in front of a soft paint blob, with no frame.
// `tone` colours the blob (sun, lime, coral, sky, teal) and `blob` picks its
// shape (a, b or c). `crop` is for photos where the arms run off the picture's
// sides: the lower half is trimmed to the blob so no straight edge shows.
// Doodles can be passed as children.
export default function CutOut({ src, alt, width, height, tone = 'sun', blob = 'a', crop = false, sizes = '(max-width: 880px) 80vw, 460px', preload = false, className = '', children }) {
  const classes = ['cutout', `cutout--${blob}`, `tone-${tone}`, crop && 'cutout--crop', className].filter(Boolean).join(' ')
  return (
    <div className={classes}>
      <div className="cutout-blob" />
      {children}
      <div className="cutout-person">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} quality={85} preload={preload} />
      </div>
    </div>
  )
}
