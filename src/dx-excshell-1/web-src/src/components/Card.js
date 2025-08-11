/* 
* <license header>
*/

import React, { useState } from 'react';
import { ActionGroup, View, Flex, Text, Well, Image, Divider, Item } from '@adobe/react-spectrum';
import AssetsDownloaded from '@spectrum-icons/workflow/AssetsDownloaded';
import EditIn from '@spectrum-icons/workflow/EditIn';
import Send from '@spectrum-icons/workflow/Send';

function Card({ params, contentfragment, aemauthorurl, template }) {
  const { __typename, _path, _dmS7Url, title, description } = template;
  const [smartcropProblem, setSmartcropProblem] = useState(false);

  let smartcrop = '';
  if (description) {
    smartcrop = description.includes('smartcrop') ? description.substring(description.indexOf('smartcrop')) : '';
    smartcrop = smartcrop.replace('smartcrop', '').trim();
    description = description.includes('smartcrop') ? description.substring(0, description.indexOf('smartcrop')) : description;
  }

  const checkImage = async (value, smartcrop) => {
    const response = await fetch(`${value}${smartcrop}`);
    console.log('Image response:', response.status, smartcrop);
    if (response.status !== 200) {
      setSmartcropProblem(true);
    } else {
      setSmartcropProblem(false);
    }
  }

  const dmParams = params.map(key => {
    const value = contentfragment[key];
    if (typeof value === 'object' && value !== null) {
      if (value.__typename === 'MultiFormatString') {
        value = value.plaintext || '';
      } else if (value.__typename === 'ImageRef') {
        checkImage(value._dmS7Url, smartcrop);
        value = value._dmS7Url.replace('https://s7d1.scene7.com/is/image/', '') || '';
        // value = encodeURIComponent(value);
        value = smartcrop ? `is(${value}${smartcrop})` : value;
      }
    }
    return `$${key}=${encodeURIComponent(value)}`;
  });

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
      {__typename === 'ImageRef' && (
        <Flex direction="row" gap="size-100">
          <View>
            <Well>
              <Text>No template</Text>
            </Well>
          </View>
        </Flex>
      )}

      {__typename === 'DocumentRef' && (
        <Flex direction="row" gap="size-100">
          <View>
            <Well>
              {smartcropProblem && (
                <Text color="red">Smartcrop not found {smartcrop}</Text>
              )}
              {!smartcropProblem && (
                <Image src={_dmS7Url.replace('/content/', '/image/') + '?' + dmParams.join('&') + '&wid=475&qlt=100&fit=constrain&cache=off'} alt={description} width={'100%'} />
              )}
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
      )}
    </View>
  )


}

export default Card;
