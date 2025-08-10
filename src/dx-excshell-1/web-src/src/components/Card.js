/* 
* <license header>
*/

import React, { useState } from 'react';
import { ActionGroup, View, Flex, Text, Well, Image, Divider, Item } from '@adobe/react-spectrum';
import AssetsDownloaded from '@spectrum-icons/workflow/AssetsDownloaded';
import EditIn from '@spectrum-icons/workflow/EditIn';
import Send from '@spectrum-icons/workflow/Send';

function Card({ params, contentfragment, aemauthorurl, template }) {
  console.log(contentfragment);
  const { _path, _dmS7Url, title, description } = template;

  let smartcrop = '';
  if(description) {
    smartcrop = description.includes('smartcrop') ? description.substring(description.indexOf('smartcrop')) : '';
    smartcrop = smartcrop.replace('smartcrop', '').trim();
    description = description.includes('smartcrop') ? description.substring(0, description.indexOf('smartcrop')) : description;
  }
  console.log('Smartcrop:', smartcrop);
  const dmParams = params.map(key => {
    const value = contentfragment[key];
    if(typeof value === 'object' && value !== null) {
      if(value.__typename === 'MultiFormatString') {
        value = value.plaintext || '';
      } else if( value.__typename === 'ImageRef') {
        value = value._dmS7Url.replace('https://s7d1.scene7.com/is/image/', '') || '';
        // value = encodeURIComponent(value);
        value = smartcrop? `is(${value}${smartcrop})` : value;
      }
    }
    return `$${key}=${encodeURIComponent(value)}`;
    // if (key === 'bannerimage') {
    //   console.log(value._dmS7Url);
    //   const img = value._dmS7Url.replace('https://s7d1.scene7.com/is/image/', '');
    //   return `$${key}=is(${img}:email)`; // Use fmt=png-alpha for email
    // }
    // else if (key === 'description') {
    //   return `$${key}=${encodeURIComponent(value.plaintext)}`;
    // }
    // return `$${key}=${encodeURIComponent(value)}`;
  });

  //const smartcrop = {
  // console.log(description.includes('smartcrop') ? description.substring(description.indexOf('smartcrop')) : 'Smartcrop not enabled');
  // description = description.includes('smartcrop') ? description.substring(0, description.indexOf('smartcrop')) : description;
  // 
  console.log('Smartcrop:', smartcrop);
  // console.log(dmParams);
  //}

  console.log(dmParams);
 
  const setAction = (action, path, dmS7Url) => {
    console.log('Action:', action, 'Path:', path, 'DM S7 URL:', dmS7Url);
    if (action === 'open') {
      const url = `https://experience.adobe.com/?repoId=${aemauthorurl}#/@marianoa/assets/dm/templateeditor/${path}`;
      window.open(url, '_blank');
    } else if (action === 'download') {
      const downloadUrl = _dmS7Url.replace('/content/', '/image/') + '?' + dmParams.join('&') + '&wid=475&qlt=100&fit=constrain&cache=off';
      window.open(downloadUrl, '_blank');
    } else if (action === 'send') {
      // Implement send logic here
      console.log('Send action triggered');
    }
  };

  return (
    <View>
      <Flex direction="row" gap="size-100">
        <View>
          <Well>
            <Image src={_dmS7Url.replace('/content/', '/image/') + '?' + dmParams.join('&') + '&wid=475&qlt=100&fit=constrain&cache=off'} alt={description} width={'100%'} />
          </Well>
        </View>
        <View width={"300px"}>
          <Well><strong>Title: </strong>{title}</Well>
          <Well><strong>Description: </strong>{description}</Well>
          <ActionGroup onAction={(e) => { setAction(e, _path, _dmS7Url) }} marginTop={'size-100'}>
            <Item key="open"><EditIn />Open Template</Item>
            <Item key="download"><AssetsDownloaded />Download Banner</Item>
            <Item key="send"><Send />Send to AJO</Item>
          </ActionGroup>
        </View>
        <Divider />
      </Flex>
    </View>
  )


}

export default Card;
