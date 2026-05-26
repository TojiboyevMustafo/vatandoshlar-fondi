import { useState, useEffect } from 'react'
import './Header.css'
import logo from '../../assets/Footer_Logo.png'
import video from '../../assets/Header_Video.mp4'
import Eye from '../../assets/Header_Eye.png'
import Search from '../../assets/Header_Search.png'
import Continue from '../../assets/Header_Continue.png'
import { MenuOutlined, CloseOutlined } from '@ant-design/icons'
import { message } from 'antd'

const onClick = ({ key }) => {
  message.info(`Click on item ${key}`)
}

const items = [
  { label: 'Biz haqimizda', key: '1' },
  { label: 'Birlashmalar', key: '2' },
  { label: 'Loyihalar', key: '3' },
  { label: 'Axborot Xizmati', key: '4' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen])

  const handleItemClick = (key) => {
    onClick({ key })
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <video
        className="header_video"
        src={video}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="header_overlay" aria-hidden="true" />
      <div className="header_wrapper">
        <div className="header_content">
          <div className="header_brand">
            <img className="brand_img" src={logo} alt="Vatandoshlar logo" />
            <h2>“Vatandoshlar” Jamoat Fondi</h2>
          </div>
          <div className="header_four">
            <h1>Biz haqimizda</h1>
            <h1>Birlashmalar</h1>
            <h1>Loyihalar</h1>
            <h1>Axborot Xizmati</h1>
          </div>
          <button
            type="button"
            className="header-hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Menyuni ochish"
            aria-expanded={menuOpen}
          >
            <MenuOutlined style={{ fontSize: '20px' }} />
          </button>
          <div className="header-actions">
            <img className="actions-img" src={Eye} alt="" />
            <img className="actions-img" src={Search} alt="" />
            <h2 className="actions-h2">Ramzlarimiz</h2>
            <button type="button" className="actions_btn">
              Bog'lanish
            </button>
          </div>
        </div>
        <div className="header-end">
          <h1 className="head-end-h1">
            Biz barcha vatandoshlarni birlashtirib ularga kerakli mativatsiya
          </h1>
          <div className="header-end_link">
            <img src={Continue} alt="" />
            <h2>Batafsil</h2>
          </div>
        </div>
      </div>

      <div
        className={`header-drawer-overlay ${menuOpen ? 'header-drawer-overlay--visible' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <nav
        className={`header-drawer ${menuOpen ? 'header-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="header-drawer-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Menyuni yopish"
        >
          <CloseOutlined />
        </button>
        <ul className="header-drawer-list">
          {items.map((item) => (
            <li key={item.key}>
              <button
                type="button"
                className="header-drawer-item"
                onClick={() => handleItemClick(item.key)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
