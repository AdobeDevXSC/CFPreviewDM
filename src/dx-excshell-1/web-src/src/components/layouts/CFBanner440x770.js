import React from 'react';
import SecurBankLogo from '../../resources/sb-logo.svg';

export default function CFBanner440x770({ contentfragment, label }) {
  let assetPath = '';
  const _publishUrl = contentfragment.heroImage._publishUrl;
  
  if (_publishUrl === '') {
    assetPath = contentfragment.heroImage._authorUrl;
  } else {
    assetPath = contentfragment.heroImage._publishUrl;
  }

  return (
    <div>
      <div className='layout-wrapper'>
        <div className='banner-440x770-content'>
          <div className='banner-pic'>
            <div className='pic'>
              <img 
                loading="lazy" 
                alt="" 
                type="image/jpeg" 
                src={assetPath} 
                width="440" 
                height="770"
              />
            </div>
            <div className='logo'>
              <img src={SecurBankLogo} alt="Logo" />
            </div>
          </div>
          <div className='banner-text'>
            <h3>{contentfragment.pretitle}</h3>
            <h1>{contentfragment.headline}</h1>
            <p>{contentfragment.detail.plaintext}</p>
            <p className='button-container'>
              <a href={contentfragment.ctaLink} className='button primary'>
                {contentfragment.callToAction}
              </a>
            </p>
          </div>
        </div>
      </div>
      <h3 className='cfheading'>{label}</h3>
    </div>
  );
}