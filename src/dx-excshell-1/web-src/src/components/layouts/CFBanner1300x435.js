import React from 'react';

export default function CFBanner1300x435({ cfpath, contentfragment, label }) {
  let assetPath = '';
  const _publishUrl = contentfragment.heroImage._publishUrl;
  
  if (_publishUrl === '') {
    assetPath = contentfragment.heroImage._authorUrl;
  } else {
    assetPath = contentfragment.heroImage._publishUrl;
  }

  const itemId = "urn:aemconnection:" + cfpath + "/jcr:content/data/master";      

  return (
    <div>
      <div className='layout-wrapper'>
        <div className='banner-1300x435-content' itemScope itemID={itemId} itemfilter="cf">
          <div className='banner-pic'>
            <div className='pic'>
              <img 
                loading="lazy" 
                alt="" 
                type="image/jpeg" 
                src={assetPath} 
                width="1600" 
                height="634"
              />
            </div>
          </div>
          <div className='banner-text'>
            <h3>{contentfragment.pretitle}</h3>
            <h1 itemProp="headline" itemType="text">{contentfragment.headline}</h1>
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