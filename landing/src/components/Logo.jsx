import './Logo.css'

const logoUrl = `${import.meta.env.BASE_URL}logo.svg`

export default function Logo({ size = 28 }) {
  return <img className="logo" src={logoUrl} width={size} height={size} alt="" />
}
