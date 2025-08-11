/* 
* <license header>
*/

import React, { useState } from 'react';
import { Heading, Header, ActionGroup, Slider, Text, View, TagGroup, Item, Image, Well } from '@adobe/react-spectrum';
import EditIcon from '@spectrum-icons/workflow/Edit';
import HomeIcon from '@spectrum-icons/workflow/Home';

function SideBar({ variationname, contentfragment, aemauthorurl }) {
  const [variation, setVariation] = useState(contentfragment._variation);
  const cfpath = contentfragment._path || '';
  const cfID = contentfragment._id || '';
  const [language, setLanguage] = useState(cfpath.indexOf('/en/') !== -1 ? 'en' : 'es');
  const showDetails = cfpath ? cfpath.includes('/content/dam/') : 'true';

  const extractImageInfo = () => {
    const images = [];
    const keys = Object.keys(contentfragment);

    keys.forEach(key => {
      const item = contentfragment[key];
      if (item && (item._authorUrl || item._publishUrl || item._dynamicUrl)) {
        const imagePath = aemauthorurl + "/ui#/aem/assetdetails.html" + item._path;
        images.push({
          id: key,
          name: imagePath,
          url: item._authorUrl
        });
      }
    });

    return images;
  };

  const updateVariation = (selectedVariation) => {
    setVariation(selectedVariation);
    const params = new URLSearchParams(window.location.search);
    let paramStr = params.get('cfID');
    params.delete('cfID');
    paramStr = paramStr.replaceAll('%26', '&').replaceAll('%3D', '=').replaceAll('%3F', '?');
    const paramArray = paramStr.split('?');

    const paramObject = {};
    paramArray.forEach(param => {
      const [key, value] = param.split('=');
      if (key && value) {
        paramObject[key] = decodeURIComponent(value);
      }
    });

    const cfId = paramObject.cfID || 'adf3caff-225a-4be8-87ef-1035852214e1';
    const variationname = selectedVariation; //paramObject.variation || 'main';
    const aemUrl = paramObject.aemUrl;
    // const aemauthorurl = aemUrl || 'author-p130802-e1275950.adobeaemcloud.com';
    // const search = `cfID=${cfId}?variation=${variationname}?aemUrl=${aemUrl}`;
    params.set('cfID', `${cfId}?variation=${variationname}?aemUrl=${aemUrl}`);
    window.location.search = params.toString();
  };

  const prettifyString = (word) => {
    return word.replace('-', ' ').replace(/(?:^|\s)\S/g, a => a.toUpperCase());
  };

  const openInNewTab = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Prepare data for rendering
  const images = extractImageInfo();

  const cftags = contentfragment._tags
    ? Object.keys(contentfragment._tags).map(key => ({
      id: key,
      name: contentfragment._tags[key]
    }))
    : [];

  const getMetadataValue = (name) => {
    return contentfragment._metadata?.stringMetadata?.find(x => x.name === name)?.value || '';
  };

  return (
    <View top='size-0' start='size-0'>
      <View isHidden={!showDetails}>
        <Heading level={4}>
          <strong>Title:</strong>
          <br />
          {getMetadataValue('title')}
        </Heading>

        <Heading level={4}>
          <strong>Description:</strong>
          <br />
          {getMetadataValue('description')}
        </Heading>

        <Heading level={4}>
          <strong>Path:</strong>
          <br />
          {cfpath}
        </Heading>

        <Heading level={4}>
          <strong>ID:</strong>
          <br />
          {cfID}
        </Heading>

        <Header><strong>Tags</strong></Header>
        <TagGroup items={cftags} aria-label="TagGroup" marginBottom="10px">
          {item => <Item>{item.name}</Item>}
        </TagGroup>

        <Header><strong>Variations</strong></Header>
        <ActionGroup
          selectionMode="single"
          defaultSelectedKeys={[variationname]}
          marginTop="10px"
          marginBottom="20px"
          onAction={updateVariation}
        >
          <Item key='main'>
            <Text>Main</Text>
          </Item>
          {contentfragment._variations?.map((item) => {
            const formattedItem = item.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
            return (
              <Item key={item}>
                <Text>{prettifyString(formattedItem)}</Text>
              </Item>
            );
          })}
        </ActionGroup>

        <Well padding="size-100" marginBottom="20px">
          <Header><strong>Languages</strong></Header>
          <Text>{language === 'en' ? 'English' : 'Spanish'}</Text>
        </Well>

        <Well padding="size-100" marginBottom="20px">
          <Header><strong>Images</strong></Header>
          <ActionGroup items={images} aria-label="Images Tag Group" marginTop="15px" marginBottom="20px" isQuiet={true}>
            {item => (
              <Item key={item.id}>
                <Image src={item.url} height="50px" objectFit={"cover"} alignSelf={"flex-start"} justifySelf={"left"} />
              </Item>
            )}
          </ActionGroup>
        </Well>
      </View>
    </View>
  );
}

export default SideBar;
