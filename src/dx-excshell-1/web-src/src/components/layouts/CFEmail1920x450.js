import React from 'react';

export default function CFEmail1920x450({ contentfragment, label }) {
  let assetPath = '';
  const _publishUrl = contentfragment.heroImage._publishUrl;
  
  if (_publishUrl === '') {
    assetPath = contentfragment.heroImage._authorUrl;
  } else {
    assetPath = contentfragment.heroImage._publishUrl;
  }

  return (
    <div className="wrapper">
      <div className='email-1920x450-content layout-wrapper'>
        <div className='email-pic'>
          <img 
            loading="lazy" 
            alt="" 
            type="image/jpeg" 
            src={assetPath} 
            width="1920" 
            height="450"
          />
        </div>
        <div className='email-text'>
          <h1>{contentfragment.pretitle}</h1>
          <h3>{contentfragment.headline}</h3>
          <p className='button-container'>
            <a href={contentfragment.ctaLink} className='button primary'>
              {contentfragment.callToAction}
            </a>
          </p>
        </div>
      </div>
      <h3 className='cfheading'>{label}</h3>
    </div>
  );
}