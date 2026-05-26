import './Footer.css'
import logo from '../../assets/Footer_Logo.png'
import In from '../../assets/Footer_In.png'
import Facebook from '../../assets/Footer_Facebook.png'
import Instagram from '../../assets/Footer_Instagram.png'
import Telegram from '../../assets/Footer_Telegram.png'
import { DownOutlined } from '@ant-design/icons';
import { Dropdown, message, Space } from 'antd';

const onClick = ({ key }) => {
  message.info(`Click on item ${key}`);
};

const items = [
  {
    label: 'Overview',
    key: '1',
  },
  {
    label: 'Features',
    key: '2',
  },
  {
    label: 'Solutions',
    key: '3',
  },
  {
    label: 'Tutorials',
    key: '4'
  },
  {
    label: 'Pricing',
    key: '5'
  },
  {
    label: 'Releases',
    key: '6'
  }
];
const itemsTwo = [
  {
    label: 'About us',
    key: '1',
  },
  {
    label: 'Careers',
    key: '2',
  },
  {
    label: 'Press',
    key: '3',
  },
  {
    label: 'News',
    key: '4',
  },
  {
    label: 'Media kit',
    key: '5',
  },
  {
    label: 'Contact',
    key: '6',
  }
];
const itemsThree = [
  {
    label: 'Blog',
    key: '1',
  },
  {
    label: 'Newsletter',
    key: '2',
  },
  {
    label: 'Events',
    key: '3',
  },
  {
    label: 'Help centre',
    key: '4',
  },{
    label: 'Tutorials',
    key: '5',
  },
  {
    label: 'Support',
    key: '6',
  },
];

export default function Footer() {
  return (
    <div className='footer'>
      <div className='footer-content'>
        <div className='footer-one'>
          <div className='one-one'>
            <img className='one-img' src={logo} alt="" />
            <h2 className='one-one-h2'>"Vatandoshlar" Jamoat Fondi</h2>
          </div>
          <div className='one-two'>
            <p className='one-two-p'>Design amazing digital experiences that create more happy in the world.</p>
          </div>
        </div>
        <div className='show'>
          <div>
            <p className='main-p'>© 2077 VATANDOSHLAR FONDI UI. All rights reserved.</p>
          </div>
          <div className='main-img'>
            <img className='main-image' src={In} alt="" />
            <img className='main-image' src={Facebook} alt="" />
            <img className='main-image' src={Instagram} alt="" />
            <img className='main-image' src={Telegram} alt="" />
          </div>
        </div>
        <div className='footer-bf'>
          <div className='footer-two'>
            <p className='footer-two-h3'>Product</p>
            <h3 className='footer-two-h3'>Overview</h3>
            <h3 className='footer-two-h3'>Features</h3>
            <h3 className='footer-two-h3'>Solutions</h3>
            <h3 className='footer-two-h3'>Tutorials</h3>
            <h3 className='footer-two-h3'>Pricing</h3>
            <h3 className='footer-two-h3'>Releases</h3>
          </div>
          <div className='footer-three'>
            <p className='footer-three-h3'>Company</p>
            <h3 className='footer-three-h3'>About us</h3>
            <h3 className='footer-three-h3'>Careers</h3>
            <h3 className='footer-three-h3'>Press</h3>
            <h3 className='footer-three-h3'>News</h3>
            <h3 className='footer-three-h3'>Media kit</h3>
            <h3 className='footer-three-h3'>Contact</h3>
          </div>
          <div className='footer-four'>
            <p className='footer-four-h3'>Resources</p>
            <h3 className='footer-four-h3'>Blog</h3>
            <h3 className='footer-four-h3'>Newsletter</h3>
            <h3 className='footer-four-h3'>Events</h3>
            <h3 className='footer-four-h3'>Help Center</h3>
            <h3 className='footer-four-h3'>Tutorials</h3>
            <h3 className='footer-four-h3'>Support</h3>
          </div>
          <Dropdown className='mobile-dropdown' menu={{ items: items, onClick }}>
            <a onClick={e => e.preventDefault()}>
              <Space className='product-mobile'>
                Product<DownOutlined />
              </Space>
            </a>
          </Dropdown>
          <Dropdown className='mobile-dropdown' menu={{ items: itemsTwo, onClick }}>
            <a onClick={e => e.preventDefault()}>
              <Space className='company-mobile'>
                Company<DownOutlined />
              </Space>
            </a>
          </Dropdown>
          <Dropdown className='mobile-dropdown' menu={{ items: itemsThree, onClick }}>
            <a onClick={e => e.preventDefault()}>
              <Space className='resources-mobile'>
                Resources<DownOutlined />
              </Space>
            </a>
          </Dropdown>
        </div>

      </div>
      <div className='footer-end'>
        <div>
          <p className='end-p'>© 2077 VATANDOSHLAR FONDI UI. All rights reserved.</p>
        </div>
        <div className='end-img'>
          <img className='image' src={In} alt="" />
          <img className='image' src={Facebook} alt="" />
          <img className='image' src={Instagram} alt="" />
          <img className='image' src={Telegram} alt="" />
        </div>
      </div>
    </div>
  )
}
