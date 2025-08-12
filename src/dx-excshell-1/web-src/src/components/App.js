/* 
* <license header>
*/
import React, { useEffect, useState } from 'react';
import { Provider, defaultTheme, Grid, View, Flex} from '@adobe/react-spectrum';
import ErrorBoundary from 'react-error-boundary';
import { HashRouter as Router } from 'react-router-dom';
import SideBar from './SideBar';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Card from './Card';

function App(props) {
  // Extract URL parameters
  const params = new URLSearchParams(document.location.search);
  let paramStr = params.get('cfID');
  paramStr = 'cfID=' + paramStr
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
  const variationname = paramObject.variation || 'main';
  const aemUrl = paramObject.aemUrl;
  const aemauthorurl = aemUrl || 'author-p130802-e1275950.adobeaemcloud.com';

  const [content, setContent] = useState({});
  const [title, setTitle] = useState('Content Fragment Preview');
  const [dmParams, setDmparams] = useState([]);

  // Update document title when state changes
  useEffect(() => {
    document.title = title;
  }, [title]);

  // Set up runtime event handlers
  useEffect(() => {
    // Respond to configuration change events (e.g. user switches org)
    props.runtime.on('configuration', ({ imsOrg, imsToken, locale }) => {
      // Handle configuration changes if needed
    });

    // Respond to history change events
    props.runtime.on('history', ({ type, path }) => {
      // Handle history changes if needed
    });
  }, [props.runtime]);

  const getContentFragment = async () => {
    const persistedquery = `/graphql/execute.json/wknd-universal/ctaByID;cfID=${cfId};variation=${variationname};ts=${Math.random() * 1000}`;
    const url = `https://${aemauthorurl}${persistedquery}`;

    const options = {
      headers: {
        'Authorization': `Bearer ${props.ims.token}`,
        'Content-Type': 'application/json'
      }
    };
    console.log('requesting content fragment from:', url);
    try {
      const response = await fetch(`${url}?ts=${Math.random() * 1000}`, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentfragment = await response.json();
      if( contentfragment.errors && contentfragment.errors.length > 0) {
        throw new Error(`GraphQL error: ${contentfragment.errors.map(e => e.message)}`);
      }
  
      console.log(contentfragment);

      const items = contentfragment.data.ctaById.item
      const keys = Object.keys(items).filter(key => {
        if (key.substring(0, 1) === '_') {
          return false; // Skip metadata keys
        } else if (key === 'templates' || key === 'ctaurl') {
          return false; // Include regular content keys
        }
        return true; // Include all other keys
      });

      setDmparams(keys);

      if (contentfragment.data?.ctaById?.item) {
        const content = contentfragment.data.ctaById.item;
        setContent({ contentfragment: content });

        // Update title from metadata
        const titleMetadata = content._metadata?.stringMetadata?.find(x => x.name === 'title');
        if (titleMetadata) {
          setTitle(titleMetadata.value);
        }

        return content;
      } else {
        console.log(contentfragment);
        throw new Error(contentfragment || 'No content fragment found');
      }
    } catch (error) {
      throw new Error(`Error fetching content fragment: ${error.message}`);
      console.error('Error fetching content fragment:', error);
    }
  };

  useEffect(() => {
    getContentFragment();
  }, [cfId, variationname, aemauthorurl]);

  // Error handler on UI rendering failure
  const onError = (e, componentStack) => {
    console.error('UI Error:', e, componentStack);
  };

  // Component to show if UI fails rendering
  const fallbackComponent = ({ componentStack, error }) => (
    <React.Fragment>
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>
        Something went wrong :(
      </h1>
      <pre>{componentStack + '\n' + error.message}</pre>
    </React.Fragment>
  );

  return (
    <ErrorBoundary onError={onError} FallbackComponent={fallbackComponent}>
      <Router>
        <HelmetProvider>
          <Helmet>
            <meta name='urn:adobe:aue:system:aemconnection' content={`aem:${aemauthorurl}`} />
          </Helmet>
        </HelmetProvider>
        <Provider theme={defaultTheme} colorScheme='light'>
          <Grid
            areas={['sidebar content']}
            columns={['300px', '3fr']}
            rows={['auto']}
            gap='size-100'
          >
            <div className='sidebar'>
              <View gridArea='sidebar' padding='size-200'>
                {content.contentfragment && (
                  <SideBar
                    variationname={variationname}
                    contentfragment={content.contentfragment}
                    aemauthorurl={aemauthorurl}
                  />
                )}
              </View>
            </div>
            <View>
              {content.contentfragment && content.contentfragment.templates.length < 1 && (
                <p>No templates</p>
              )}
              <Flex direction={'column'} gap='size-100' width={'100%'}>
                {content.contentfragment && content.contentfragment.templates.map((template, index) => (
                  <Card
                    key={index}
                    params={dmParams}
                    contentfragment={content.contentfragment}
                    aemauthorurl={aemauthorurl}
                    template={template} />
                ))}
              </Flex>
            </View>
          </Grid>
        </Provider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
