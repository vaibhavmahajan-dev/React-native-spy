import logoUrl from '../../assets/rnspy-logo.svg'

export default function Logo({ size = 18, style, ...props }) {
  return (
    <img
      src={logoUrl}
      width={size}
      height={size}
      alt=""
      style={{ display: 'block', flexShrink: 0, ...style }}
      {...props}
    />
  )
}
